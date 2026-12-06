# Gallery Party

With Gallery Party, you can share a gallery with someone else and browse it together in real time. Both of you see the same screen, and videos play at the same time for both people. You can also like, comment, react, video call, use albums, and search.

<img src=images\landing.png>

## Other example

https://github.com/user-attachments/assets/94af1318-c5b1-4848-a360-712bc9373998

<img src=images\lobby.webp width=400px>
<img src=images\host.webp width=400px>
<img src=images\control.webp width=400px>
<img src=images\gallery.webp width=400px>
<img src=images\fullscreen.webp width=400px>
<img src=images\video1.webp width=400px>
<img src=images\video2.webp width=400px>
<img src=images\call1.webp width=400px>
<img src=images\call2.webp width=400px>
<img src=images\call3.webp width=400px>
<img src=images\call4.webp width=400px>

## How It Works

* **Real-time sync:** Built on Cloudflare Workers and Durable Objects to keep session state and video playback aligned across participants.
* **Media sources:** Connects to an Immich API (via Cloudflare VPC or direct URL) or mirrors a selected local folder to the other participant.

## How to Use

Choose the setup that fits your needs:

| Variant | Best For | Pros | Cons |
| :--- | :--- | :--- | :--- |
| **Cloudflare Workers + Domain** *(Recommended)* | Regular use and high traffic | Optimal caching, high request capacity | Requires a domain and an active machine for the tunnel |
| **Cloudflare Workers Only** | Quick testing | Simplest setup, no domain or local machine needed | No caching, subject to free-tier limits |
| **Local Dev Tunnel** | Local testing without a domain | No domain or Workers free-tier limits, no long-term setup | Suboptimal caching, requires a local machine, new URL on every restart |

### 1. Cloudflare Workers + Domain (Recommended)

1. [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Yazui1/gallery-party)
2. Get a (sub)domain if you do not already have one (for example, via [DigitalPlat](https://domain.digitalplat.org)).
3. Add the domain to Cloudflare following the [Cloudflare domain onboarding guide](https://developers.cloudflare.com/fundamentals/manage-domains/add-site).
4. Configure a [Cloudflare Tunnel](https://developers.cloudflare.com/tunnel) (Published application) pointing to your Worker deployment URL, and set the **HTTP Host Header** to the Worker's host.
5. Open Gallery Party at your configured subdomain.

### 2. Cloudflare Workers Only

1. [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Yazui1/gallery-party)
2. Open Gallery Party directly using the deployment URL.

### 3. Run Locally

1. Install Node.js if needed (on Windows: `winget install -e --id OpenJS.NodeJS`).
2. Clone the repository and run:

   ```bash
   npx wrangler dev --tunnel

### Connecting Immich via Cloudflare VPC (Optional)

Connect Gallery Party to a private Immich instance over Cloudflare VPC without exposing it publicly:

1. Expose your Immich instance through a **Cloudflare Tunnel** and create a **VPC Service** for it following the [Cloudflare Workers VPC documentation](https://developers.cloudflare.com/workers-vpc/).
2. Open your Gallery Party Worker's **Settings** page in the Cloudflare dashboard, add a new **VPC Service** binding named `IMMICH_VPC`, and select the VPC service created in step 1.
3. Enable the VPC option in Gallery Party to route Immich API requests privately through the binding.

## License

This project is proprietary and may only be used for **non-commercial purposes**, provided you give proper credit to the author(s).
