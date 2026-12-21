(() => {
	const ext = globalThis.browser ?? globalThis.chrome;
	const TRUSTED_ORIGINS_KEY = 'gp_trusted_origins';
	const params = new URLSearchParams(window.location.search);
	const isApproveMode = params.get('approve') === '1';

	const approveView = document.getElementById('approve-view');
	const statusView = document.getElementById('status-view');

	async function getTrustedOrigins() {
		const stored = await ext.storage?.local?.get?.(TRUSTED_ORIGINS_KEY);
		return Array.isArray(stored?.[TRUSTED_ORIGINS_KEY]) ? stored[TRUSTED_ORIGINS_KEY] : [];
	}

	if (isApproveMode) {
		approveView.classList.remove('hidden');

		const approvalId = params.get('approvalId') || '';
		const immichOrigin = params.get('immich') || '';
		const pageOrigin = params.get('page') || '';
		const needsHost = params.get('needsHost') === '1';
		const needsCookie = params.get('needsCookie') === '1';

		const hostRow = document.getElementById('approve-host-row');
		const cookieRow = document.getElementById('approve-cookie-row');
		const immichEl = document.getElementById('approve-immich-origin');
		const pageEl = document.getElementById('approve-page-origin');
		const allowBtn = document.getElementById('approve-allow');
		const cancelBtn = document.getElementById('approve-cancel');
		const statusEl = document.getElementById('approve-status');

		if (needsHost && immichOrigin) {
			hostRow.classList.remove('hidden');
			immichEl.textContent = immichOrigin;
		}
		if (needsCookie && pageOrigin) {
			cookieRow.classList.remove('hidden');
			pageEl.textContent = pageOrigin;
		}

		async function sendResult(granted, error) {
			try {
				await Promise.resolve(
					ext.runtime.sendMessage({
						type: 'gp_approval_result',
						approvalId,
						granted,
						error
					})
				);
			} catch {
				// ignore if no listener
			}
			window.close();
		}

		cancelBtn.addEventListener('click', () => {
			cancelBtn.disabled = true;
			allowBtn.disabled = true;
			void sendResult(false, 'Permission request was cancelled');
		});

		allowBtn.addEventListener('click', async () => {
			allowBtn.disabled = true;
			statusEl.textContent = '';
			statusEl.className = 'status';
			try {
				// Must call permissions.request() before any other await to preserve user-gesture in Firefox
				if (needsHost && immichOrigin && ext.permissions?.request) {
					const granted = await ext.permissions.request({ origins: [`${immichOrigin}/*`] });
					if (!granted) {
						allowBtn.disabled = false;
						statusEl.textContent = 'Host permission was denied.';
						statusEl.className = 'status err';
						return;
					}
				}
				if (needsCookie && pageOrigin && ext.storage?.local) {
					const list = await getTrustedOrigins();
					if (!list.includes(pageOrigin)) {
						list.push(pageOrigin);
						await ext.storage.local.set({ [TRUSTED_ORIGINS_KEY]: list });
					}
				}
				await sendResult(true);
			} catch (err) {
				allowBtn.disabled = false;
				statusEl.textContent = err instanceof Error ? err.message : 'Could not grant access';
				statusEl.className = 'status err';
			}
		});
		return;
	}

	statusView.classList.remove('hidden');
	const trustedCard = document.getElementById('trusted-card');
	const trustedList = document.getElementById('trusted-list');
	const grantHostForm = document.getElementById('grant-host-form');
	const grantHostInput = document.getElementById('grant-host-input');
	const grantHostBtn = document.getElementById('grant-host-btn');
	const grantHostStatus = document.getElementById('grant-host-status');

	grantHostForm.addEventListener('submit', async (e) => {
		e.preventDefault();
		grantHostStatus.textContent = '';
		grantHostStatus.className = 'status';

		let origin = '';
		try {
			const parsed = new URL(grantHostInput.value.trim());
			if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
				throw new Error('URL must start with http:// or https://');
			}
			origin = parsed.origin;
		} catch (err) {
			grantHostStatus.textContent =
				err instanceof Error ? err.message : 'Enter a valid http:// or https:// URL';
			grantHostStatus.className = 'status err';
			return;
		}

		if (!ext.permissions?.request) {
			grantHostStatus.textContent = 'Host permissions are managed automatically by this browser.';
			grantHostStatus.className = 'status ok';
			return;
		}

		grantHostBtn.disabled = true;
		try {
			const granted = await ext.permissions.request({ origins: [`${origin}/*`] });
			if (granted) {
				grantHostInput.value = '';
				grantHostStatus.textContent = `Allowed ${origin}. Reload Gallery Party if needed.`;
				grantHostStatus.className = 'status ok';
			} else {
				grantHostStatus.textContent = 'Permission request was denied.';
				grantHostStatus.className = 'status err';
			}
		} catch (err) {
			grantHostStatus.textContent = err instanceof Error ? err.message : 'Could not grant access';
			grantHostStatus.className = 'status err';
		} finally {
			grantHostBtn.disabled = false;
		}
	});

	async function renderTrustedOrigins() {
		try {
			const list = await getTrustedOrigins();
			trustedList.textContent = '';
			if (list.length === 0) {
				trustedCard.classList.add('hidden');
				return;
			}
			trustedCard.classList.remove('hidden');
			for (const origin of list) {
				const row = document.createElement('div');
				row.className = 'origin-item';
				const label = document.createElement('span');
				label.className = 'mono';
				label.textContent = origin;
				const removeBtn = document.createElement('button');
				removeBtn.type = 'button';
				removeBtn.className = 'link';
				removeBtn.textContent = 'Remove';
				removeBtn.addEventListener('click', async () => {
					const latest = await getTrustedOrigins();
					const next = latest.filter((o) => o !== origin);
					await ext.storage.local.set({ [TRUSTED_ORIGINS_KEY]: next });
					await renderTrustedOrigins();
				});
				row.appendChild(label);
				row.appendChild(removeBtn);
				trustedList.appendChild(row);
			}
		} catch {
			trustedCard.classList.add('hidden');
		}
	}

	void renderTrustedOrigins();
})();
