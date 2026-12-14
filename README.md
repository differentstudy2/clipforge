# ClipForge

**15 free online video tools that run entirely in the browser** — no upload, no account, no watermark.
UI in বাংলা · English · हिन्दी. Processing uses FFmpeg WebAssembly, loaded from CDN on first use
(~31 MB, cached by the browser afterwards). Files never leave the visitor's device.

## Tools

| Tool | URL |
| --- | --- |
| Video Splitter (5/10/15/30s, custom duration, equal parts, custom cut points, trim, overlap, 9:16 crop, speed, MP3 + thumbnails) | `/video-splitter/` |
| Video Compressor | `/video-compressor/` |
| GIF Maker | `/gif-maker/` |
| Audio Cutter (MP3 from audio or video) | `/audio-cutter/` |
| Format Converter (MP4/WebM/MKV/MOV/AVI/MP3/WAV/M4A/OGG/FLAC) | `/format-converter/` |
| Video Merge / Join | `/video-merge/` |
| 9:16 Blur Background (Reels & Shorts) | `/blur-background/` |
| Replace Audio / Add Music | `/replace-audio/` |
| Text & Watermark (Bengali/Hindi text supported) | `/watermark/` |
| Rotate & Flip | `/rotate-flip/` |
| Volume Adjust (up to 300%) | `/volume-adjust/` |
| Video Loop | `/video-loop/` |
| Reverse Video (clips up to 60s) | `/reverse-video/` |
| Fade In / Fade Out | `/fade-in-out/` |
| Frame Extractor (images in a ZIP) | `/frame-extractor/` |

Plus `/guide/`, `/about/`, `/privacy-policy/`, `/terms-of-service/`, `/contact/`,
`/disclaimer/` and `/cookie-policy/`. Every tool result downloads through a styled
download-wait page with three ad slots (demo creatives until AdSense IDs are added, see below).

## Project structure

```
index.html                  Home / landing page
<tool-slug>/index.html      One real URL per tool (SEO), same app, opens on that tool
guide/ about/ privacy-policy/ terms-of-service/ contact/ disclaimer/ cookie-policy/
assets/app.css              Shared styles
assets/app.js               Shared app (all 15 tools, i18n bn/en/hi, routing)
assets/favicon.svg
404.html  sitemap.xml  robots.txt
vercel.json                 Vercel config (clean URLs, trailing slash, cache/security headers)
firebase.json  .firebaserc  Firebase Hosting config
```

Each page is a real HTML file with its own `<title>`, meta description, canonical URL,
Open Graph/Twitter tags and JSON-LD (WebApplication + FAQ for tool pages), reusing the
SEO copy built into the app. In-app navigation updates the URL to the real path
(`PAGE_SLUGS` in `assets/app.js`), so deep links, refresh and the back button all work.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

Any static file server works. Serve from the repository root — asset paths are relative,
so the site also works from a sub-path, but canonical/sitemap URLs assume the domain root.

## Deploy: GitHub → Vercel (test) → Firebase Hosting (live)

### 1. Push to GitHub

```bash
git remote add origin https://github.com/<your-username>/clipforge.git
git push -u origin main
```

(Create the empty `clipforge` repository on GitHub first; do not initialise it with a README.)

### 2. Test on Vercel

1. Go to vercel.com → **Add New → Project** → import the `clipforge` GitHub repository.
2. Framework preset: **Other**. No build command, no output directory change (root is served).
3. Deploy. You get a `*.vercel.app` URL — test every tool on phone and desktop.
4. Every later `git push` redeploys automatically.

### 3. Go live on Firebase Hosting

1. Create a project at console.firebase.google.com and enable **Hosting**.
2. Put your project ID in `.firebaserc` (replace `YOUR_FIREBASE_PROJECT_ID`).
3. Install the CLI once: `npm install -g firebase-tools`, then `firebase login`.
4. From this folder: `firebase deploy --only hosting`.
5. Add your custom domain in Firebase Console → Hosting → **Add custom domain**
   (free SSL is automatic).

> The site is fully static and all processing is client-side, so both Vercel's and
> Firebase's free tiers are enough. There is no server cost per user.

## Before launch checklist

- [ ] **Replace the placeholder domain.** Canonical tags, Open Graph URLs, `sitemap.xml`
      and `robots.txt` currently use `https://clipforge.example.com`. Replace it with the
      real domain everywhere:
      `grep -rl clipforge.example.com . | xargs sed -i 's|https://clipforge.example.com|https://YOUR-DOMAIN|g'`
      (on macOS use `sed -i ''`). Then redeploy.
- [ ] Submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console.
- [ ] Confirm the contact email on `/contact/` is the public support address you want.
- [ ] Test all 15 tools with a real video on a phone (first run downloads the ~31 MB
      FFmpeg engine; large files should use fast-copy mode where offered).

## Adding real AdSense ads

The download-wait page has three ad slots (top leaderboard, sticky sidebar, in-content)
currently showing clearly-labelled demo creatives. To go live:

1. Get the site approved in Google AdSense and create three ad units.
2. In `assets/app.js`, find the `ADSENSE` config near the download-page code:
   ```js
   var ADSENSE={ client:"", slots:{ top:"", side:"", bottom:"" } }
   ```
3. Fill in `client` with your publisher ID (`ca-pub-...`) and `slots.top/side/bottom`
   with the three ad-unit slot IDs.
4. Redeploy. The demo creatives are replaced by live AdSense units automatically;
   no other code change is needed. (Also add your `ads.txt` file at the site root
   with the line AdSense gives you.)

Note: having About/Privacy/Terms/Contact/Disclaimer/Cookie pages helps, but AdSense
approval is Google's decision on the whole site — a custom domain and some real
traffic/content history improve the odds.

## Notes

- Default UI language is Bengali; visitors can switch to English or Hindi in the header.
  To default to English for international traffic, change `var LANG="bn"` in
  `assets/app.js` to `"en"`.
- The FFmpeg core is fetched from a public CDN (jsDelivr, with unpkg fallback) at
  runtime, so the first split/conversion needs an internet connection.
- Reverse video is limited to clips up to 60 seconds (browser memory).
