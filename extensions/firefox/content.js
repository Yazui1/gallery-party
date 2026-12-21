(() => {
	const ext = globalThis.browser ?? globalThis.chrome;
	if (!ext?.runtime?.getURL) return;

	// Only activate on Gallery Party pages (zero overhead on unrelated sites)
	const marker = document.querySelector('meta[name="gallery-party-immich-bridge"]');
	if (!marker) return;

	const bridgeUrl = ext.runtime.getURL('bridge.html');
	const bridgeOrigin = new URL(bridgeUrl).origin;

	document.documentElement.dataset.gpImmichBridge = '1';

	let iframeReady = false;
	/** @type {MessagePort[]} */
	const pendingPorts = [];

	const iframe = document.createElement('iframe');
	iframe.src = bridgeUrl;
	iframe.setAttribute('aria-hidden', 'true');
	iframe.tabIndex = -1;
	iframe.style.cssText =
		'display:none!important;width:0!important;height:0!important;border:0!important;position:fixed!important;pointer-events:none!important;';

	function attachPortToIframe(port) {
		if (!iframe.contentWindow) {
			port.close();
			return;
		}
		iframe.contentWindow.postMessage({ type: 'gp_bridge_attach' }, bridgeOrigin, [port]);
	}

	window.addEventListener('message', (event) => {
		// Ready signal from our hidden extension iframe
		if (event.source === iframe.contentWindow && event.origin === bridgeOrigin) {
			if (event.data?.type === 'gp_bridge_iframe_ready') {
				iframeReady = true;
				for (let i = 0; i < pendingPorts.length; i++) {
					attachPortToIframe(pendingPorts[i]);
				}
				pendingPorts.length = 0;
				window.dispatchEvent(new CustomEvent('gp-immich-bridge-ready'));
			}
			return;
		}

		// Port handshake from the Gallery Party page (same window & origin)
		if (event.source !== window || event.origin !== window.location.origin) return;
		if (event.data?.type !== 'gp_bridge_connect') return;
		const port = event.ports?.[0];
		if (!port) return;

		if (iframeReady) {
			attachPortToIframe(port);
		} else {
			pendingPorts.push(port);
		}
	});

	(document.documentElement || document.body).appendChild(iframe);
})();
