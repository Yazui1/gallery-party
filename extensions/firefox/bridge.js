(() => {
	const ext = globalThis.browser ?? globalThis.chrome;
	const TRUSTED_ORIGINS_KEY = 'gp_trusted_origins';
	const EXPOSED_HEADERS = [
		'content-type',
		'content-length',
		'content-range',
		'accept-ranges'
	];
	const ALLOWED_REQUEST_HEADERS = new Set([
		'x-api-key',
		'accept',
		'content-type',
		'range'
	]);
	const ALLOWED_METHODS = new Set(['GET', 'HEAD', 'POST']);

	// ---- In-memory O(1) caches synced with browser extension events ----

	/** @type {Set<string> | null} */
	let trustedOriginsCache = null;
	/** @type {Promise<Set<string>> | null} */
	let trustedOriginsLoad = null;

	/** @type {Map<string, boolean>} */
	const hostPermCache = new Map();

	/** @type {Map<string, string | null>} */
	const cookieCache = new Map();

	ext.storage?.onChanged?.addListener((changes, areaName) => {
		if (areaName !== 'local' || !(TRUSTED_ORIGINS_KEY in changes)) return;
		const next = changes[TRUSTED_ORIGINS_KEY]?.newValue;
		trustedOriginsCache = new Set(Array.isArray(next) ? next : []);
	});

	ext.permissions?.onAdded?.addListener(() => {
		hostPermCache.clear();
	});

	ext.permissions?.onRemoved?.addListener(() => {
		hostPermCache.clear();
	});

	ext.cookies?.onChanged?.addListener((changeInfo) => {
		if (changeInfo?.cookie?.name === 'immich_access_token') {
			cookieCache.clear();
		}
	});

	function isLoopbackOrigin(origin) {
		try {
			const u = new URL(origin);
			return (
				u.hostname === 'localhost' ||
				u.hostname === '127.0.0.1' ||
				u.hostname === '[::1]'
			);
		} catch {
			return false;
		}
	}

	async function loadTrustedOrigins() {
		if (trustedOriginsCache) return trustedOriginsCache;
		if (!trustedOriginsLoad) {
			trustedOriginsLoad = (async () => {
				try {
					const stored = await ext.storage?.local?.get?.(TRUSTED_ORIGINS_KEY);
					const list = Array.isArray(stored?.[TRUSTED_ORIGINS_KEY])
						? stored[TRUSTED_ORIGINS_KEY]
						: [];
					trustedOriginsCache = new Set(list);
				} catch {
					trustedOriginsCache = new Set();
				} finally {
					trustedOriginsLoad = null;
				}
				return trustedOriginsCache;
			})();
		}
		return trustedOriginsLoad;
	}

	async function isOriginTrustedForCookies(pageOrigin) {
		if (!pageOrigin || pageOrigin === 'null') return false;
		if (isLoopbackOrigin(pageOrigin)) return true;
		const set = await loadTrustedOrigins();
		return set.has(pageOrigin);
	}

	/** @type {Map<string, Promise<boolean>>} */
	const hostPermInflight = new Map();
	/** @type {Map<string, Promise<string | null>>} */
	const cookieInflight = new Map();

	async function hasHostPermission(origin) {
		const cached = hostPermCache.get(origin);
		if (cached !== undefined) return cached;
		const pending = hostPermInflight.get(origin);
		if (pending) return pending;
		const task = (async () => {
			try {
				if (!ext.permissions?.contains) return true;
				const granted = Boolean(await ext.permissions.contains({ origins: [`${origin}/*`] }));
				hostPermCache.set(origin, granted);
				return granted;
			} catch {
				return false;
			} finally {
				hostPermInflight.delete(origin);
			}
		})();
		hostPermInflight.set(origin, task);
		return task;
	}

	async function getImmichSessionToken(origin, forceRefresh = false) {
		if (!forceRefresh && cookieCache.has(origin)) {
			return cookieCache.get(origin);
		}
		const inflightKey = forceRefresh ? `${origin}:force` : origin;
		const pending = cookieInflight.get(inflightKey);
		if (pending) return pending;
		const task = (async () => {
			try {
				const cookie = await ext.cookies?.get?.({
					url: `${origin}/`,
					name: 'immich_access_token'
				});
				const val = cookie?.value || null;
				cookieCache.set(origin, val);
				return val;
			} finally {
				cookieInflight.delete(inflightKey);
			}
		})();
		cookieInflight.set(inflightKey, task);
		return task;
	}

	// ---- Approval Prompt Coordination ----

	/** @type {Map<string, { resolve: (res: { granted: boolean; error?: string }) => void; windowId: number | null; settled: boolean }>} */
	const pendingApprovals = new Map();
	/** @type {Set<number>} */
	const recentlyClosedWindows = new Set();

	function settleApproval(approvalId, result) {
		const entry = pendingApprovals.get(approvalId);
		if (!entry || entry.settled) return;
		entry.settled = true;
		pendingApprovals.delete(approvalId);
		entry.resolve(result);
	}

	ext.runtime?.onMessage?.addListener((msg) => {
		if (msg?.type !== 'gp_approval_result' || typeof msg.approvalId !== 'string') return;
		hostPermCache.clear();
		settleApproval(msg.approvalId, {
			granted: Boolean(msg.granted),
			error: typeof msg.error === 'string' ? msg.error : undefined
		});
	});

	ext.windows?.onRemoved?.addListener((closedWindowId) => {
		let matched = false;
		for (const [id, entry] of pendingApprovals.entries()) {
			if (entry.windowId === closedWindowId) {
				matched = true;
				settleApproval(id, { granted: false, error: 'Permission prompt was closed' });
			}
		}
		if (!matched && pendingApprovals.size > 0) {
			recentlyClosedWindows.add(closedWindowId);
			setTimeout(() => recentlyClosedWindows.delete(closedWindowId), 5000);
		}
	});

	function createApprovalId() {
		if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
			return crypto.randomUUID();
		}
		return `ap-${Date.now()}-${Math.random().toString(36).slice(2)}`;
	}

	async function handleEnsureAccess(port, pageOrigin, msg) {
		const id = msg.id;
		const rawUrl = typeof msg.immichUrl === 'string' ? msg.immichUrl : '';
		const useSessionCookie = Boolean(msg.useSessionCookie);
		let parsed;
		try {
			parsed = new URL(rawUrl);
			if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
				throw new Error('Invalid protocol');
			}
		} catch {
			port.postMessage({ id, ok: false, status: 400, error: 'Invalid Immich URL' });
			return;
		}

		const immichOrigin = parsed.origin;
		// Bypass permission cache on explicit ensure_access checks so freshly revoked/granted perms are accurate
		hostPermCache.delete(immichOrigin);
		const needsHost = !(await hasHostPermission(immichOrigin));
		const needsCookieTrust =
			useSessionCookie && Boolean(pageOrigin) && !(await isOriginTrustedForCookies(pageOrigin));

		if (!needsHost && !needsCookieTrust) {
			port.postMessage({ id, ok: true, granted: true });
			return;
		}

		if (!ext.windows?.create) {
			port.postMessage({
				id,
				ok: false,
				status: 403,
				error: `Click the Gallery Party Bridge extension icon to allow access to ${immichOrigin}.`
			});
			return;
		}

		const approvalId = createApprovalId();
		const qs = new URLSearchParams({
			approve: '1',
			approvalId,
			immich: immichOrigin,
			page: pageOrigin || '',
			needsHost: needsHost ? '1' : '0',
			needsCookie: needsCookieTrust ? '1' : '0'
		});
		const popupUrl = ext.runtime.getURL(`popup.html?${qs.toString()}`);

		const result = await new Promise((resolve) => {
			const entry = { resolve, windowId: null, settled: false };
			pendingApprovals.set(approvalId, entry);

			void Promise.resolve(
				ext.windows.create({
					url: popupUrl,
					type: 'popup',
					width: 370,
					height: 250
				})
			)
				.then((win) => {
					if (entry.settled) return;
					if (win && typeof win.id === 'number') {
						entry.windowId = win.id;
						if (recentlyClosedWindows.delete(win.id)) {
							settleApproval(approvalId, {
								granted: false,
								error: 'Permission prompt was closed'
							});
						}
					}
				})
				.catch((err) => {
					settleApproval(approvalId, {
						granted: false,
						error:
							err instanceof Error
								? err.message
								: 'Could not open extension permission prompt'
					});
				});
		});

		if (result.granted) {
			hostPermCache.delete(immichOrigin);
			port.postMessage({ id, ok: true, granted: true });
		} else {
			port.postMessage({
				id,
				ok: false,
				status: 403,
				error: result.error || 'Extension permission was not granted'
			});
		}
	}

	/**
	 * Handles a single bridged Immich fetch over a dedicated MessagePort.
	 * Uses Transferable ArrayBuffer on response -> zero-copy back to the Gallery Party page.
	 */
	async function handlePortFetch(port, pageOrigin, msg, inflight) {
		const id = msg.id;
		const rawUrl = typeof msg.url === 'string' ? msg.url : '';
		let parsedUrl;
		try {
			parsedUrl = new URL(rawUrl);
		} catch {
			port.postMessage({ id, ok: false, status: 400, error: 'Invalid Immich URL' });
			return;
		}

		if (
			(parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') ||
			!parsedUrl.pathname.startsWith('/api/')
		) {
			port.postMessage({
				id,
				ok: false,
				status: 403,
				error: 'Bridge only permits Immich /api/* requests'
			});
			return;
		}

		const method = typeof msg.method === 'string' ? msg.method.toUpperCase() : 'GET';
		if (
			!ALLOWED_METHODS.has(method) ||
			(method === 'POST' && parsedUrl.pathname !== '/api/search/metadata')
		) {
			port.postMessage({
				id,
				ok: false,
				status: 405,
				error: 'Method not permitted by Immich Bridge'
			});
			return;
		}

		const permitted = await hasHostPermission(parsedUrl.origin);
		if (!permitted) {
			port.postMessage({
				id,
				ok: false,
				status: 403,
				error: `Extension lacks host permission for ${parsedUrl.origin}. Reconnect Immich to approve access.`
			});
			return;
		}

		const headers = new Headers();
		if (msg.headers && typeof msg.headers === 'object') {
			for (const [k, v] of Object.entries(msg.headers)) {
				const lower = k.toLowerCase();
				if (ALLOWED_REQUEST_HEADERS.has(lower) && typeof v === 'string' && v.length > 0) {
					headers.set(lower, v);
				}
			}
		}

		// Optional browser session cookie authentication when no API key is provided
		const usingCookieAuth = Boolean(msg.useSessionCookie && !headers.has('x-api-key'));
		if (usingCookieAuth) {
			const trusted = await isOriginTrustedForCookies(pageOrigin);
			if (!trusted) {
				port.postMessage({
					id,
					ok: false,
					status: 403,
					error: `Approve session-cookie access for ${pageOrigin} when prompted, or enter an Immich API key.`
				});
				return;
			}
			try {
				const token = await getImmichSessionToken(parsedUrl.origin);
				if (!token) {
					port.postMessage({
						id,
						ok: false,
						status: 401,
						error: `No active Immich browser session found for ${parsedUrl.origin}. Sign in to Immich in this browser or enter an API key.`
					});
					return;
				}
				headers.set('authorization', `Bearer ${token}`);
			} catch {
				port.postMessage({
					id,
					ok: false,
					status: 401,
					error: 'Could not read Immich session cookie from browser. Enter an API key instead.'
				});
				return;
			}
		}

		const ctrl = new AbortController();
		inflight.set(id, ctrl);

		try {
			const doFetch = () => {
				const fetchInit = {
					method,
					headers,
					credentials: 'omit',
					signal: ctrl.signal
				};
				if (msg.body !== undefined && msg.body !== null && method !== 'GET' && method !== 'HEAD') {
					fetchInit.body = msg.body;
				}
				return fetch(parsedUrl.toString(), fetchInit);
			};

			let res = await doFetch();

			// If cached session cookie went stale (401), refresh once from browser cookies and retry
			if (res.status === 401 && usingCookieAuth) {
				void res.body?.cancel().catch(() => {});
				const refreshed = await getImmichSessionToken(parsedUrl.origin, true).catch(() => null);
				if (refreshed && headers.get('authorization') !== `Bearer ${refreshed}`) {
					headers.set('authorization', `Bearer ${refreshed}`);
					res = await doFetch();
				}
			}

			const outHeaders = {};
			for (let i = 0; i < EXPOSED_HEADERS.length; i++) {
				const h = EXPOSED_HEADERS[i];
				const val = res.headers.get(h);
				if (val !== null) outHeaders[h] = val;
			}

			if (method === 'HEAD') {
				const empty = new ArrayBuffer(0);
				port.postMessage(
					{
						id,
						ok: true,
						status: res.status,
						statusText: res.statusText,
						headers: outHeaders,
						body: empty
					},
					[empty]
				);
				return;
			}

			const buf = await res.arrayBuffer();
			port.postMessage(
				{
					id,
					ok: true,
					status: res.status,
					statusText: res.statusText,
					headers: outHeaders,
					body: buf
				},
				[buf]
			);
		} catch (err) {
			if (err && err.name === 'AbortError') {
				port.postMessage({ id, ok: false, aborted: true, status: 0, error: 'Aborted' });
			} else {
				const detail = err instanceof Error ? err.message : String(err);
				port.postMessage({
					id,
					ok: false,
					status: 502,
					error: `Could not reach Immich at ${parsedUrl.origin}: ${detail}`
				});
			}
		} finally {
			inflight.delete(id);
		}
	}

	window.addEventListener('message', (event) => {
		if (event.source !== window.parent) return;
		if (event.data?.type !== 'gp_bridge_attach') return;
		const port = event.ports?.[0];
		if (!port) return;

		// Always trust the browser-verified MessageEvent.origin, never a caller-supplied string
		const pageOrigin =
			typeof event.origin === 'string' && event.origin !== 'null' ? event.origin : '';
		if (!pageOrigin) {
			port.close();
			return;
		}

		/** @type {Map<string, AbortController>} */
		const inflight = new Map();

		port.onmessage = (ev) => {
			const msg = ev.data;
			if (!msg || typeof msg !== 'object') return;
			if (msg.type === 'close') {
				for (const ctrl of inflight.values()) {
					ctrl.abort();
				}
				inflight.clear();
				port.onmessage = null;
				port.close();
				return;
			}
			if (msg.type === 'ensure_access' && typeof msg.id === 'string') {
				void handleEnsureAccess(port, pageOrigin, msg);
				return;
			}
			if (msg.type === 'abort' && typeof msg.id === 'string') {
				const ctrl = inflight.get(msg.id);
				if (ctrl) {
					ctrl.abort();
					inflight.delete(msg.id);
				}
				return;
			}
			if (msg.type === 'fetch' && typeof msg.id === 'string') {
				void handlePortFetch(port, pageOrigin, msg, inflight);
			}
		};

		port.postMessage({ type: 'gp_bridge_attached', version: '1' });
	});

	// Notify content script that the hidden iframe is ready to receive MessagePorts
	try {
		window.parent.postMessage({ type: 'gp_bridge_iframe_ready' }, '*');
	} catch {
		// ignore if opened standalone
	}
})();
