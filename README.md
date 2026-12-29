# Gallery Party

Browse photos and videos together in real time. Share a private, end-to-end encrypted room link and explore a **Local Folder** or **Immich** library in sync.

* **Synced viewing:** Scroll, zoom, fullscreen, video playback, and cursors stay in sync.
* **Interactive:** Likes, 1–5 star ratings, floating comments, quick reactions, albums, and search.
* **Built-in extras:** Floating video call, VR / 3D gallery mode and background audio playlists.
* **Private by default:** End-to-end encrypted in the browser. Media streams directly from your device or Immich without uploading your library first.

<img src="images/landing.png" alt="Gallery Party landing page">

## Demo & Screenshots

https://github.com/user-attachments/assets/94af1318-c5b1-4848-a360-712bc9373998

<details>
<summary>More screenshots</summary>

<br>

<img src="images/lobby.webp" width="400" alt="Lobby">
<img src="images/host.webp" width="400" alt="Host setup">
<img src="images/control.webp" width="400" alt="Room controls">
<img src="images/gallery.webp" width="400" alt="Synced gallery grid">
<img src="images/fullscreen.webp" width="400" alt="Fullscreen viewer">
<img src="images/video1.webp" width="400" alt="Synced video playback">
<img src="images/video2.webp" width="400" alt="Video controls">
<img src="images/call1.webp" width="400" alt="Video call invite">
<img src="images/call2.webp" width="400" alt="Video call active">
<img src="images/call3.webp" width="400" alt="Video call overlay">
<img src="images/call4.webp" width="400" alt="Video call in gallery">

</details>

## How It Works

* **End-to-end encrypted:** Your room key lives only in the URL `#fragment` (never sent to the server). Photos, videos, comments, and Immich credentials are encrypted in your browser.
* **Two media sources:** Stream a **Local Folder** (subfolders become albums) or an **Immich** library (via the included browser extension). Either person can share.
* **Cloudflare-powered:** Uses Cloudflare Workers + Durable Objects for real-time sync and caches encrypted media chunks at Cloudflare's edge for fast playback.

## How to Use

**As a Guest** *(no account or extension needed)*
* Open the invite link from the host (or enter the room code + key in `/lobby`).
* Browse, react, comment, rate, start a video call, or enter VR/3D mode.

**As a Host**
1. Open `/lobby` → **Host** tab and sign in (if you set a host password).
2. Unlock/create your local **Host Vault** (saves your room key & settings in your browser).
3. Click **Create Room**, share the invite link, and pick a **Local Folder** or **Immich** source.
4. Click **Stop Room** when done to disconnect everyone and remove the room.

## Immich Bridge Extension

Required **only** for the person sharing an Immich library (guests and Local Folder users don't need it). Prebuilt folders are included in [`extensions/chrome`](extensions/chrome) and [`extensions/firefox`](extensions/firefox).

**Install**
1. Click **Code → Download ZIP** on GitHub and extract it.
2. **Chrome / Edge / Brave / Arc:** Open `chrome://extensions` → enable **Developer mode** → **Load unpacked** → select `extensions/chrome`.
3. **Firefox (127+):** Open `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on…** → select `extensions/firefox/manifest.json` *(must be reloaded after Firefox restarts)*.
4. Reload Gallery Party.

**Use**
1. Pick **Immich** in Gallery Party and enter your Immich URL.
2. Paste an **API key**, or leave it blank to reuse your current Immich browser login.
3. Click **Allow** in the extension popup on first use (manage/revoke access anytime from the toolbar icon).

## How to Deploy (Self-Host)

Runs on **Cloudflare's Free tier**. Pick the option that fits you:

| Option | Best For | Why Choose It | Trade-off |
| :--- | :--- | :--- | :--- |
| **1. Workers + Domain (Tunnel)** *(Recommended)* | Regular use, large libraries & videos | Cloudflare's CDN caches encrypted media *before* your Worker — saves free-tier requests and loads faster | Needs a domain + an always-on machine running `cloudflared` |
| **2. Workers Only** | Quick 2-minute cloud setup | One-click deploy; no domain or home server needed | Cached media still counts toward the 100k/day free Worker limit |
| **3. Run Locally** | Occasional use without Cloudflare | No Cloudflare account, no domain, no daily limits | Only online while your PC is running; new URL every restart |

### 1. Cloudflare Workers + Domain via Tunnel *(Recommended)*
1. [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Yazui1/gallery-party)
2. Add a domain/subdomain to Cloudflare (e.g. free via [DigitalPlat](https://domain.digitalplat.org) — [guide](https://developers.cloudflare.com/fundamentals/manage-domains/add-site)).
3. Create a [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) (**Zero Trust → Networks → Tunnels**) and add a **Published application route**:
   * **Service:** `HTTPS` → `<your-worker>.workers.dev`
   * **HTTP Host Header:** `<your-worker>.workers.dev`
4. *(Recommended)* In Cloudflare Dashboard → **Caching → Configuration**, set **Browser Cache TTL** to **Respect Existing Headers**.
5. Open Gallery Party at your custom domain.

### 2. Cloudflare Workers Only
1. [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Yazui1/gallery-party)
2. Open the `*.workers.dev` URL shown after deployment.

### 3. Run Locally
1. Install [Node.js](https://nodejs.org) (Windows: `winget install -e --id OpenJS.NodeJS`).
2. Download/clone this repo and run:
   ```bash
   npx wrangler d1 migrations apply gallery-party-db --local
   npx wrangler dev --tunnel
   ```
3. Share the temporary URL printed in the terminal.

## License

This project is proprietary and may only be used for **non-commercial purposes**, provided you give proper credit to the author(s).
