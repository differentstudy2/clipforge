# ClipForge

**45 free online tools that run entirely in the browser** — no upload, no account,
no watermark. UI in 10 languages (English default; বাংলা · हिन्दी · Español · Português ·
Français · Deutsch · العربية · Bahasa Indonesia · اردو), with a light/dark theme toggle (follows the
device setting until the visitor switches it). Processing uses FFmpeg WebAssembly, loaded
from CDN on first use (~31 MB, cached by the browser afterwards). Files never leave the
visitor's device.

- **Live test site:** https://clipforge-azure-phi.vercel.app/
- **GitHub repository:** https://github.com/differentstudy2/clipforge

## Tools (45 live)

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
| Video Trimmer (keep the part you need) | `/video-trimmer/` |
| Crop Video (16:9, 9:16, 1:1, 4:5, custom) | `/crop-video/` |
| Resize Video (aspect ratio / resolution, fit or fill) | `/resize-video/` |
| Mute Video (remove the audio track) | `/mute-video/` |
| Add Text to Video (position, size, colour, timing; Bengali supported) | `/add-text/` |
| Thumbnail Maker (1280×720 and 1080×1920 JPG/PNG) | `/thumbnail-maker/` |
| Slideshow Maker (photos + music to MP4) | `/slideshow-maker/` |
| Screen Recorder (browser capture, optional mic) | `/screen-recorder/` |
| Webcam Recorder (camera + mic) | `/webcam-recorder/` |
| Voice Changer (deep, chipmunk, robot, echo) | `/voice-changer/` |
| MP4 to MP3 (128/192/320 kbps) | `/mp4-to-mp3/` |
| MOV to MP4 (fast copy or re-encode) | `/mov-to-mp4/` |
| WebM to MP4 | `/webm-to-mp4/` |
| GIF to MP4 (loop 1–5×) | `/gif-to-mp4/` |
| Compress MP4 (level + resolution, before/after sizes) | `/compress-mp4/` |
| Video Speed Changer (0.25x–4x, pitch kept or mute) | `/video-speed-changer/` |
| Add Music to Video (keep/replace original, volume balance, loop/trim) | `/add-music-to-video/` |
| Add Subtitles (SRT burn-in via canvas overlay, Bengali/Hindi safe, ≤250 cues) | `/add-subtitles/` |
| Image Compressor (canvas, quality + max width, JPG/WebP) | `/image-compressor/` |
| Ringtone Maker (15/30/40s, fade, MP3) | `/ringtone-maker/` |
| Audio Merger (join audio files into one MP3) | `/audio-merger/` |
| Bass Booster (+5/+10/+15 dB, audio or video) | `/bass-booster/` |
| Image Resizer (pixels, presets, JPG/PNG/WebP) | `/image-resizer/` |
| QR Code Generator (text/URL to PNG, offline) | `/qr-code-generator/` |
| PDF to Image (pages to JPG/PNG, ZIP) | `/pdf-to-image/` |
| Image to PDF (A4/Letter/fit, margins) | `/image-to-pdf/` |
| Video Filters (grayscale, sepia, vintage, vivid…) | `/video-filters/` |
| Meme Maker (top/bottom text, Bengali works) | `/meme-maker/` |
| Intro Maker (animated title intro MP4) | `/intro-maker/` |
| YouTube Uploader (connect channel, direct API upload) | `/youtube-uploader/` |

Plus `/studio/` (MdjMiah Studio editor, below) with its own screen pages
`/studio/dashboard/`, `/studio/publish/`, `/studio/analytics/`,
`/studio/calendar/`, `/studio/account/` and `/studio/export/`, `/all-tools/` (the All Tools directory, below), `/guide/`, `/about/`,
`/privacy-policy/`, `/terms-of-service/`, `/contact/`, `/disclaimer/` and
`/cookie-policy/`. Every tool result downloads through a styled download-wait page with
three ad slots (demo creatives until AdSense IDs are added, see below).

## All Tools directory and roadmap

`/all-tools/` lists the 45 live tools plus **1,682 directory cards across 48 niches**
(1,657 still to build; 25 cards already work through a live tool and link straight to
it, e.g. Video to Audio Converter via the Audio Cutter; 77 cards are marked AI-later because
they may need a server/API). Cards have search and status filters
(Available / Coming Soon / AI-later), niche jump chips, and bn/en/hi labels and
descriptions. Tool names are de-duplicated across all niches — every card name is
unique. Most planned tools can run free in the browser like the current ones.
Build order: high-search converter/SEO pages first, then audio and effects,
templates and design next, AI tools only once the site earns.

| Niche | Cards |
| --- | --- |
| Converter & SEO pages | 20 |
| Audio | 65 |
| Effects & filters | 45 |
| Templates | 12 |
| Design | 31 |
| Image | 43 |
| AI & text | 36 |
| Utility & calculators | 40 |
| Video editing | 65 |
| Social media | 18 |
| Education | 42 |
| Business | 30 |
| Health & fitness | 48 |
| Developer | 39 |
| Finance & investing | 38 |
| Travel | 41 |
| Food & cooking | 41 |
| Gaming | 40 |
| Wedding & events | 43 |
| Kids | 40 |
| Music | 41 |
| Home & property | 42 |
| Cars & vehicles | 37 |
| Fashion & beauty | 46 |
| Sports | 30 |
| Religion & astrology | 43 |
| Agriculture | 48 |
| Jobs & career | 32 |
| Pets | 49 |
| Environment & weather | 40 |
| Law & documents | 32 |
| Photography | 27 |
| E-commerce & shops | 28 |
| SEO & marketing | 27 |
| Baby & parenting | 23 |
| Crafts & DIY | 30 |
| Productivity | 22 |
| Entertainment & fun | 19 |
| Language & translation | 29 |
| Math & science | 35 |
| News & media | 30 |
| Construction | 27 |
| Security & privacy | 37 |
| Transport & logistics | 27 |
| Government services | 24 |
| Charity & social work | 37 |
| Hotels & restaurants | 18 |
| Banking & insurance | 24 |
| **Total planned cards** | **1,681** |

The directory data lives in `assets/app.js` (`DIR_NICHES`, with `DIR_UI` labels in
bn/en/hi and `DIR_NICHE_ICON`); the home-page banner count comes from `dirCounts()`,
so it stays correct as cards are added. The 2026-12-15 expansion (180 → 1,681 cards,
8 → 48 niches) was generated by `tools-build/build_directory.py` from the niche
master list plus the 28 niche lists from 2026-12-14/15, de-duplicated against the
existing cards and the then-25 live tools; `tools-build/verify_directory.js` re-checks
counts, duplicates, labels and icons. `tools-build/` is git-ignored (working files,
not deployed).

## What's new in this update

- **Studio live-check defect fixes** (v3.6.7, 2026-12-31): preview
  height budget 100dvh-428px so frame+tools fit stage without
  clipping header/timeline; Generate/Voice Cloning two-button cards
  wrap text+badge inside; Export right column gains real settings
  summary (FPS/aspect/format/duration); Calendar Monday-first
  weekday header row; Brand Kit duplicate heading removed;
  Analytics header balanced grid. Cache `?v=20261231-livefix`, SW
  `clipforge-shell-v3.6.7`.

- **Studio comprehensive polish** (v3.6.6, 2026-12-31): owner asked
  to improve every tab/panel. Live visual check first (preview small,
  Export lower-right empty, rail bottom icon below fold). CSS pass:
  rail compact (47px items, all incl. Account fit), preview larger
  (height budget 100dvh-368px, caps 1420/430/640), panel sticky
  title + dense spacing + input/button max-width, timeline denser,
  screens max 1320 centred + table/img overflow guards, Export
  equal-height columns with CTA pinned bottom. Bengali/light/dark/
  mobile. Cache `?v=20261231-livefix`, SW
  `clipforge-shell-v3.6.6`.

- **Studio Export overlap fix** (v3.6.5, 2026-12-31): owner
  screenshot v3.6.4 — Export columns overlapped, stacked/clipped
  left, right empty. Root cause: later editor rules
  `.st-app .st-work{grid-template-columns:76px 320px ...}` tie in
  specificity with `.st-app .st-work-screen` and win by order, so
  every non-editor screen got rail | 320px screen | empty 1fr.
  Screen grid now `.st-app .st-work.st-work-screen` (76px +
  minmax(0,1fr)); Export panel width:100% max 1180 centred,
  columns minmax(0,1fr) minmax(0,1.1fr), children min-width:0,
  quality grid minmax(0,1fr) tracks; stacks ≤900px, screen flex
  column ≤820px. No overlap 1920/1366/mobile. Cache
  `?v=20261231-exportoverlap`, SW `clipforge-shell-v3.6.5`.

- **Studio Export full workspace** (v3.6.4, 2026-12-31): owner
  screenshot — Export content squeezed in a narrow left column, huge
  empty right (`.st-pro-screen` margin auto shrink-to-fit inside the
  screen-wrap grid). Export panel now width:100% centred max 1180px,
  two columns: left project preview (aspect frame) + summary rows
  (format/canvas/duration/clips/text/captions), right quality cards,
  long-video warning, progress/result and a full-width big Export
  button; stacks on mobile. Export logic unchanged. Cache
  `?v=20261231-exportpro`, SW `clipforge-shell-v3.6.4`.

- **Studio editor alignment + viewport fit** (v3.6.3, 2026-12-31):
  owner screenshot v3.6.2. (1) Timeline clip appeared in the TEXT
  row, VIDEO row empty: `.st-track-heads` grid rows begin with the
  24px ruler row but the heads had no ruler spacer, so every label
  sat one row too high; added `.st-th-ruler` spacer in the render,
  clip/labels/ruler/playhead now align lane-for-lane. (2) Huge
  empty area below the timeline: v3.6.1 `.st-work{height:100%}`
  made the work grid studio-height *plus* topbar; work area is a
  flex child again (`flex:1;min-height:0`), editor fits exactly
  100dvh, document never scrolls, left panel scrolls internally,
  timeline pinned bottom. (3) Preview frame width budget now
  reserves topbar + canvas tools + timeline (`100dvh - 440px`), so
  the project-aspect frame (16:9/9:16/1:1) is never clipped by the
  stage into a wide black box. Cache `?v=20261231-alignfix`, SW
  `clipforge-shell-v3.6.3`.

- **Studio editor layout fix** (v3.6.2, 2026-12-31): owner screenshot
  red boxes. (1) Left panel clipped at right edge — grid columns
  `1fr` = minmax(auto,1fr), nowrap buttons forced overflow; fixed
  with minmax(0,1fr) panel grids, panel min-width:0/overflow-x
  hidden/scrollbar-gutter. Panel also narrowed 400px -> 320px
  (300/280 at narrower breakpoints) so preview + timeline get more
  width. (2) Preview centred in stage (align-items/margin-inline
  auto, frame aspect caps kept 16:9/9:16/1:1). (3) Giant orange
  block over TEXT/AUDIO/CAPTIONS: v3.6.1 `.st-tracks>*{min-width:
  100%}` hit the playline <i>, stretching the 2px line full width;
  now only ruler/track rows get min-width:100%, playline locked
  2px, filmstrip thumbnails position:relative inside the VIDEO
  track clip. Cache `?v=20261231-layoutfix`, SW
  `clipforge-shell-v3.6.2`.

- **Studio editor fill + dense layout** (v3.6.1, 2026-12-31): owner
  screenshot showed a huge empty area below the timeline. Workspace
  now fills viewport height (work grid stretch, rail/panel/maincol
  100% height, panel own scroll), stage flexes with a larger centred
  canvas (frame width capped by viewport height per aspect),
  timeline pinned to the workspace bottom (`margin-top:auto`),
  timeline tracks span full width (`min-width:100%`). Video panel:
  duplicate oversized Google Drive + Record blocks removed, one
  compact import row (Drive · Archive.org · URL); Record stays in
  the top two-button row. Waveform decode note hidden when no
  clip/music. Audit: all studio screens/panels render in 10
  languages, no duplicate ids or undefined/NaN. Cache
  `?v=20261231-studiofill`, SW `clipforge-shell-v3.6.1`.

- **Professional Account upgrade** (v3.6.0, 2026-12-16): owner asked
  what a professional Profile tab should hold, where cloud projects
  actually save, why the channel needed reconnecting, and for
  complete Settings, a live-ready Plan & Storage and a Chrome
  install icon. Profile tab: avatar, name edit, email + verified
  chip, sign-in method (providerData), account created / last
  sign-in (Firebase metadata), copyable User ID, connected-accounts
  summary, session sign-out, delete-account link to Danger zone.
  Cloud Projects: clear note that project metadata saves to
  **Firebase Firestore** under the account (not Cloudflare), media
  never uploads and re-links by filename; usage count + estimated
  metadata size, rename (inline) and duplicate. Connected Channel
  persistence: on connect (Account/Publish/Analytics/uploader) the
  channel id/name/avatar/subs/views/videos/uploads saves to the
  Firestore profile (`profile.channel`), seeds Publish/Analytics/
  Account on load so it shows connected everywhere; one silent GIS
  refresh (`prompt:"none"`, login_hint) per session, honest note
  that Google tokens expire ~1h and Reconnect is one tap; explicit
  Disconnect clears the saved channel, token expiry (401) does not.
  Studio Settings complete: language/theme/aspect/quality plus FPS
  (24/30/60), default YouTube privacy, caption style and autosave
  (60s cloud save while signed in) — saved to Firestore and inside
  project JSON. Plan & Storage live-ready: no mock badge, real free
  limits (`CF_FREE` 50 projects / ~900 KB each / 24 favourites),
  real counts + metadata size + usage bar; only payment is not
  live, Upgrade says so plainly. Privacy tab: Chrome install card
  with Chrome icon (`beforeinstallprompt`, menu instructions
  fallback), export-my-data JSON (profile/settings/channel/projects),
  privacy summary + policy link. True tabs + centred 980px kept,
  10 languages, light/dark/mobile. Cache `?v=20261216-acctpro`,
  SW `clipforge-shell-v3.6.0`.

- **Account true tabs + centred column** (v3.5.2, 2026-12-16):
  owner reported the Account left list only scrolled — every card
  stayed visible — and desktop cards stretched full-width. The
  section list is now true tabs (`ST.acct.tab`, default Profile):
  clicking Profile / Cloud Projects / Tools / Connected Channel /
  Settings / Plan / Privacy / Danger Zone shows ONLY that
  section's card (`hidden` + `.on`), active tab orange-highlighted
  (`aria-selected`), mobile chips identical, Danger tab only when
  signed in (invalid tab falls back to Profile). Content column
  centred at max 980px with side margins
  (`.st-pub2.st-acctpro`), compact cards, narrower 216px tab rail.
  All ids/bindings, guest sign-in, Sign out, light/dark and the
  10 languages unchanged. Cache `?v=20261216-accttabs`,
  SW `clipforge-shell-v3.5.2`.

- **Avatar-only headers + rail account avatar** (v3.5.1,
  2026-12-16): owner asked for no name text in the header.
  Main site header and MdjMiah Studio header now show only the
  round profile photo when signed in (initials circle without a
  photo; name/email still in the dropdown head and tooltip) —
  dropdown unchanged (Account / Dashboard / Studio / red
  Sign out), Login button when signed out. The Studio left
  rail's bottom Account item replaces its person icon with the
  signed-in user's avatar photo (label "Account" stays, orange
  ring while Account is open, tooltip/aria-label carries the
  account name/email so it is clear who is logged in); signed
  out it keeps the person icon. One Firebase session syncs
  everywhere, light/dark, mobile. Cache
  `?v=20261216-avataronly`, SW `clipforge-shell-v3.5.1`.

- **Clear logout + Account page reorganized** (v3.5.0,
  2026-12-16): Logout is visible everywhere — main header
  profile dropdown (Account / Dashboard / MdjMiah Studio /
  red Sign out, with icons), Studio header avatar dropdown
  (Account / Dashboard / Editor / Sign out; avatar is now a
  menu button, closes on outside click/Escape), Account page
  prominent Sign out buttons (hero, section nav, Session row)
  and Login/Sign up signed-in card. One `cfAuthSignOut()` for
  all: instant Firebase sign-out, state syncs across main
  site, tool pages and Studio (one session), "You have been
  signed out" toast, Account/Login pages return home, other
  screens stay put with Login showing in both headers.
  `/studio/account/` reorganized: profile hero with real
  counts, sticky icon section nav (Profile / Cloud Projects /
  Tools / Connected Channel / Settings / Plan / Privacy /
  Danger Zone + Sign out; horizontal chips on mobile) and
  clean grouped cards, each section with icon header; all
  previous ids/bindings kept (sign-in, name edit, cloud
  open/delete/save, favourites, settings, channel, install,
  danger delete-all confirm). 10-language labels, light/dark.
  Cache `?v=20261216-logout`, SW `clipforge-shell-v3.5.0`.

- **Studio header/avatar fix + full page audit** (v3.4.1,
  2026-12-16): owner screenshot — signed in on Account but the
  topbar/avatar was missing. Root cause: the rail's active-item
  `scrollIntoView` scrolled the document, pushing the header
  off-screen on Account/Analytics/Calendar; Publish tab/publish
  jumps did the same. Rail and screen containers now scroll
  internally only, document scroll resets after studio render,
  and `html` is locked in studio mode. Auth resolution now
  re-renders the Studio on every screen (avatar was stale on
  Editor/Publish/Analytics/Calendar/Export), signed-out header
  shows a Login pill (next = current studio page), signed-in
  shows photo/initials + name. Audit of editor/dashboard/
  publish/analytics/calendar/account/export + login/signup +
  main header (render sim guest+signed, 9 editor panels,
  bn/hi/ar/ur/de, duplicate ids, tag balance, binding scan)
  also fixed: Settings export-quality select was unbound
  (now wired to `ST.exportQuality` 720p/1080p, selected state,
  project settings applied on load), topbar clipping at narrow
  widths, props slide-over wider than small phones. Cache
  `?v=20261216-headerfix`, SW `clipforge-shell-v3.4.1`.

- **Site-wide account sync** (v3.4.0, 2026-12-16): one Firebase
  auth session (clipforge-f71da) everywhere — main header far
  right shows Login when signed out, profile photo/initials +
  name dropdown (Account / MdjMiah Studio / Sign out) when
  signed in; tool pages, Studio header avatar and Account page
  share the session, sign-out applies instantly everywhere.
  SDK lazy-loads on idle after first paint; header slot is
  reserved (no layout shift). New `/login/` and `/signup/`
  pages: Google + email/password, create account, forgot
  password (reset email), real Firebase error messages,
  redirect back to `?next=` (same-origin only) or Studio
  account. Links in mega menu + footer, sitemap 64 URLs.
  10-language core labels. Cache `?v=20261216-authsync`,
  SW `clipforge-shell-v3.4.0`.
- **Account Pro** (v3.3.0, 2026-12-16):
  `/studio/account/` rebuilt studio-quality in the Publish v2 /
  Analytics Pro design system (existing CSS variables, light/dark,
  no CDN): profile hero card (Google photo or initials, name, email,
  real counts — cloud projects, favourites, recent tools, current
  aspect), Google + email sign-in, profile name edit, cloud project
  cards (thumbnail gradient, aspect badge, clips, date, Open/Delete)
  + Save current project, favourite/recent tools, Studio settings
  (language, theme, default aspect, default export quality — applied
  live, saved to the Firebase profile and carried in project JSON;
  1080p/4K honestly Upcoming), connected YouTube channel status
  (real channel/subs/videos when connected in-session, Connect /
  Publish / Analytics / Disconnect), plan & storage honest Upcoming
  mock (free plan, real saved-project count), privacy note (media
  never uploads), PWA install, and a Danger zone that deletes all
  cloud projects + profile data only after an inline confirmation.
  10-language core labels. Cache `?v=20261216-accountpro`,
  SW `clipforge-shell-v3.3.0`.

- **Publish centre v2 design** (v3.2.0, 2026-12-16):
  `/studio/publish/` rebuilt same-to-same from the owner's
  `clipforge-publish-centre-v2.html` design file (no Tailwind CDN;
  existing CSS variables, light/dark): hero + Back to Editor, four
  stat cards (Scheduled, Published this week, Channels, Current
  project — real counts/state), Connected channels 2-column cards
  with honest status chips (YouTube real Connected/Connect;
  Facebook/Instagram Meta review, TikTok audit, X developer app —
  Upcoming, manual posting), New publish card (aspect preview with
  the queued video, title/caption synced with the YouTube form,
  platform selection chips, schedule/thumbnail state, OK/Check
  checks, Save draft = project JSON, Schedule = calendar, Publish =
  the real YouTube upload), Platform settings tabs
  (YouTube/Facebook/Instagram/TikTok/X; YouTube pane = the full
  embedded publish form + Shorts phone preview + API note, other
  panes = use-main toggle, caption with character count, format,
  aspect, location/page/visibility, hashtags, copy-caption and a
  phone preview — variant prep saved in the project, honestly
  Upcoming), right rail with this week's calendar strip (today
  highlighted, scheduled days marked) and the live Queue
  (uploading progress, scheduled, recently published; labelled
  example rows only when empty). All v3.1.0 publish functionality
  kept. Cache `?v=20261216-publishv2`, SW `clipforge-shell-v3.2.0`.

- **Publish centre ready** (v3.1.0, 2026-12-16):
  `/studio/publish/` is now the complete publish flow. The YouTube
  Uploader engine/form is embedded in the Studio Publish screen
  (`ytBodyHtml()` shared with `/youtube-uploader/`; `ytRender()`
  renders into Publish when it is open and clears the tool page so
  element ids stay unique; YouTube scopes only, Drive keeps its own
  token client — never mixed). Connect/channel, video source
  (export result added to the queue in place, file, Drive,
  Archive.org search/import, URL), title/description/tags/category/
  privacy/made-for-kids, thumbnail upload + mock preview, schedule
  (`publishAt`), playlist select/create, SRT captions, chapters,
  first comment, duplicate warning, title score, upload
  progress/cancel/retry banner and success link. Facebook,
  Instagram, TikTok and X cards stay honest Upcoming + review/audit
  requirement, with per-platform variant prep (aspect 9:16/1:1/16:9,
  caption, hashtag helper, copy-caption) saved in the project JSON
  (`publishVariants`) — no fake publish buttons. Queue status,
  real recent uploads (when connected) and the schedule summary are
  on the same page. Cache `?v=20261216-publishready`, SW
  `clipforge-shell-v3.1.0`.



- **Analytics real data + channel management** (v3.0.0, 2026-12-16):
  `/studio/analytics/` now uses the YouTube Analytics API v2 with a
  separate token client (`yt-analytics.readonly`); monetary scope
  (`yt-analytics-monetary.readonly`) is requested only from the
  Revenue tab and denial/non-monetized channels show an honest
  unavailable note. Date ranges 7/28/90/365/lifetime drive real
  views, watch time, subscribers, likes/comments/shares, traffic
  sources, geography, device, demographics and top videos;
  impressions/CTR shown only when the API returns them. Reports
  are cached per range for the session (quota). Manage tab +
  Video Inspector: edit title/description/privacy
  (`videos.update`), delete only after confirm modal, comment
  list/hide (`comments.setModerationStatus`), playlist summary.
  Mock remains only for realtime/retention/heatmap/AI tips,
  badged Upcoming. Google Cloud note: YouTube Analytics API must
  be enabled and the two analytics scopes added to the OAuth
  consent screen for the owner account to grant them.

- **Analytics Pro: full channel analytics page** (v2.9.0,
  2026-12-16): owner-supplied design file
  (`clipforge_studio_youtube_analytics_studio.html`, "YouTube
  Analytics Pro") recreated same-to-same in the existing CSS system
  — no Tailwind/Chart.js CDN, charts are lightweight inline SVG.
  `/studio/analytics/` now has: channel header (avatar, live-sync
  status, date-range selector, Sync Now / Export Report CSV /
  Disconnect), orange Connect YouTube banner when disconnected,
  Studio Insight strip, Overview/Content/Audience/Revenue/Scheduled
  tabs, 5 KPI cards (click switches the Flagship Performance
  metric), Flagship line chart, Realtime Telemetry + Top Content
  (48h), Traffic Sources doughnut, Top Geographies, Format &
  Device Split, Views-by-recent-video bars, Top Performing table
  (format filter + sort), Returning vs New, Demographics,
  viewer-hours heatmap, revenue KPI/monthly/sources, Scheduled
  Publishing Queue with inline reschedule, and a Video Inspector
  panel (funnel, retention curve, copy link, open in editor).
  Real data: channel name/avatar, subscribers, total views, video
  count, recent uploads + their views, scheduled queue (calendar).
  Everything else (watch time, CTR, revenue, traffic, geo,
  demographics, retention) is example content from the design
  file, always dashed + "Upcoming/শীঘ্রই" badge, never fake-real.
  Core labels bn/en/hi + English fallback in the other 7.
  APP_VERSION 2.8.3 → 2.9.0, timeline entry,
  cache `?v=20261216-analyticsreal`, SW `clipforge-shell-v2.9.0`.
  QC 10/10 (`tools-build/verify_analyticspro.js`).

- **MdjMiah Studio: wider, fixed header, profile avatar** (v2.8.3,
  2026-12-16): owner feedback — workspace felt narrow, scrolling
  moved the whole page including the header, Studio needed its own
  name, profile avatar wanted at the header's far right. Studio is
  now **MdjMiah** (header brand "MdjMiah · Studio", titles/meta/
  SEO/home banner renamed, URLs unchanged, ← ClipForge back link
  kept). Studio is a true app shell: body/page locked to 100dvh,
  header is a fixed-height flex item that never scrolls away, only
  the work area below scrolls internally (editor canvas/timeline
  intact, screens scroll inside). Wider workspace: rail 64→76px,
  panel 380→400px (350/310px at narrower widths), screen content
  column 1180→1440px (calendar 1560px). Profile avatar at the far
  right of the header: Google photo when signed in, initials
  circle otherwise (person icon signed out), click → Account page;
  auth state re-renders the header. APP_VERSION 2.8.2 → 2.8.3,
  timeline entry, cache `?v=20261216-mdjmiah`,
  SW `clipforge-shell-v2.8.3`. QC 10/10
  (`tools-build/verify_mdjmiah.js`).

- **Studio rail scroll** (v2.8.2, 2026-12-16): owner screenshot —
  12 rail items overflowed short viewports, flex items shrank and
  labels were cut, scrollbar was hidden. Rail now `overflow-y:auto`
  with thin hover scrollbar, items `flex:0 0 auto` (min-height
  52px), labels wrap instead of clipping, no horizontal overflow;
  scroll position preserved across re-renders and the active item
  scrolls into view; mobile rail scrolls horizontally. APP_VERSION
  2.8.1 → 2.8.2, timeline entry, cache `?v=20261216-railscroll`,
  SW `clipforge-shell-v2.8.2`. QC 10/10
  (`tools-build/verify_railscroll.js`).

- **Studio header flush + rail icons** (v2.8.1, 2026-12-16): owner
  screenshots — grey gap above Studio topbar (`.page` padding-top
  26px) and Analytics/Calendar/Account rail links had no icons.
  Studio mode zeroes page top padding/margin, topbar is sticky
  `top:0` on every screen; rail bottom links now render icon +
  11px label like other rail items, active orange. APP_VERSION
  2.8.0 → 2.8.1, timeline entry, cache `?v=20261216-stickyhead`,
  SW `clipforge-shell-v2.8.1`. QC 10/10
  (`tools-build/verify_stickyhead.js`).

- **Studio VEED-style editor panels** (v2.8.0, 2026-12-16): owner
  sent 17 VEED screenshots; rail is now AI Tools / Video / Audio /
  Image / Subtitles / Text / Elements / Brand Kit / Settings
  (Analytics/Calendar/Account links under the rail). Functional:
  Remove silences (peak analysis trims quiet gaps), Video upload/
  record + Archive.org stock search & import via /api/fetch proxy,
  Audio upload + volume/mute, Image upload to media bin + logo,
  background gradient swatches (preview + export pad colour),
  Subtitles manual/SRT, 22 text style presets (Simple/Title/Lower
  Third/Other, web-safe fonts, click adds editable overlay, font
  honoured in export canvas), Elements shapes + progress bar as
  overlays, Brand Kit (templates + brand), Settings size/resize/
  quality/background colour/duration/soundwave+ghost toggles/FPS/
  filters. Mock (dashed + Upcoming/শীঘ্রই badge, never fake):
  AI clean/filler/eye-contact/background/green-screen, Generate
  (transitions/characters/voice/video/image/dubbing), talking
  characters, stock music/SFX example rows, stock images/GIFs,
  version history. APP_VERSION 2.7.1 → 2.8.0, timeline entry,
  cache `?v=20261216-veedpanels`, SW `clipforge-shell-v2.8.0`.
  QC 10/10 (`tools-build/verify_veedpanels.js`).

- **Studio export freeze fix** (v2.7.1, 2026-12-16): owner bug —
  5:38 clip export → Chrome "Page Unresponsive", progress 0%.
  Cause: the FFmpeg core `exec()` is synchronous on the main
  thread; one exec re-encoding the whole clip blocks JS for
  minutes, so progress callbacks cannot paint and Cancel cannot be
  clicked. Fix: (1) stream-copy fast path when nothing changes the
  media (single full clip, no trim/filter/fade/anim/speed/volume/
  text/caption/music/logo — `-c copy`, falls back to rendering if
  the codec/container cannot copy into MP4); (2) chunked rendering
  — clips render in ≤8s pieces over 2 min (10s over 1 min, 15s
  otherwise), each piece a separate exec with paint/yield between,
  real per-piece progress ("Part i of n") on both the top bar and
  the Export screen, Cancel checked between pieces (button on the
  Export screen too); pieces concat-copy per clip, transitions and
  the text/music final pass unchanged; animated clips are not
  chunked (animation spans the clip); (3) long videos (>2 min) use
  x264 `ultrafast`/CRF 24/`-threads 1`; (4) Export screen long-
  video warning (chunked rendering, keep tab open, trim/720p
  finishes sooner) in bn/en/hi + core labels in 7 languages;
  (5) FS cleanup of inputs/pieces/joined/final after export to
  bound memory. APP_VERSION 2.7.0 → 2.7.1 with timeline entry;
  cache `?v=20261216-exportfix`; SW cache
  `clipforge-shell-v2.7.1`. QC 10/10
  (`tools-build/verify_exportfix.js`, incl. 5:38 piece plan +
  native-FFmpeg chunk concat).

- **Studio professional screens with useful data** (v2.7.0,
  2026-12-16): owner instruction — every Studio page professional UI
  with useful data inside; where real data/content does not exist
  yet, mock content clearly labelled "Upcoming"/"শীঘ্রই" (dashed
  `.st-mock` + `.st-up-badge`, `stUpcoming` in all 10 languages,
  bn/en/hi full + core labels in the other 7), never presented as
  real. Dashboard: greeting (account name when signed in), New
  project, stat cards (projects/scheduled real; published/views
  real only when YouTube connected, else Upcoming-labelled),
  Continue editing project cards (current/cloud/recent with
  gradient thumb, aspect badge, clips, last edited, bar; empty →
  labelled example cards), start + template rows, quick tools,
  right column upcoming publishes (real calendar entries; empty →
  labelled examples), recent activity (real session actions via
  `stLogActivity` on project save/export/schedule; empty →
  labelled examples), cloud summary. Editor: media thumbnails get
  duration badges, media count chip. Publish: platform cards with
  logos/status (YouTube real; Facebook/Instagram/TikTok Upcoming +
  review note), schedule summary + next publish, playlist summary
  Upcoming-labelled. Analytics: stat cards + views-by-video bar
  chart from real recent uploads when connected; disconnected →
  connect button + Upcoming-labelled mock stats/chart (no fake
  numbers). Calendar: platform colour legend + upcoming list
  (real or labelled examples), today highlight kept. Account:
  profile card (initial avatar, name/email, cloud + favourite
  counts), plan/storage Upcoming-labelled mock. Export: quality
  cards (selected = real canvas; 1080p/4K Upcoming), progress,
  download + publish actions. APP_VERSION 2.6.0 → 2.7.0 with
  timeline entry; cache `?v=20261216-studiopro`; SW cache
  `clipforge-shell-v2.7.0`. QC 10/10
  (`tools-build/verify_studiopro2.js`).

- **Studio screens are separate pages** (v2.6.0, 2026-12-16): owner
  asked for separate pages — `/studio/` is the Editor and Dashboard,
  Publish, Analytics, Calendar, Account and Export each have their
  own folder page (`/studio/dashboard/`, `/studio/publish/`,
  `/studio/analytics/`, `/studio/calendar/`, `/studio/account/`,
  `/studio/export/`) with unique title/meta/OG/JSON-LD/noscript,
  boot skeleton and sitemap entries (62 pages total). In-app
  switching (segmented pill + rail, now real links) uses pushState
  with no reload, so project state is preserved; direct load,
  refresh and bookmarks open the right screen; browser back/forward
  works via popstate. APP_VERSION 2.5.0 → 2.6.0 with timeline
  entry; cache `?v=20261216-studioroutes`; SW cache
  `clipforge-shell-v2.6.0`. QC 10/10
  (`tools-build/verify_studioroutes.js`).

- **Studio full workspace screens, no popups** (v2.5.0, 2026-12-16):
  owner feedback "pop up ta keno" — Dashboard, Analytics, Calendar,
  Account, Publish and Export are no longer popup modals. Each is a
  full workspace screen replacing the editor area below the 62px
  topbar (64px rail stays), own scroll, VEED-style flat light/dark,
  centred 1180px content column (calendar 1320px): dashboard
  project/template grids + cloud/recent, analytics stat cards,
  calendar month, account profile card, publish platform cards,
  export settings grid. Segmented pill Dashboard/Editor/Publish and
  rail items switch screens exclusively (one screen at a time, no
  editor peeking, no backdrop); Close buttons became back-to-editor.
  Editor reachable with an empty project. IDs/functionality kept,
  10 languages, mobile stacked. APP_VERSION 2.4.1 → 2.5.0 with
  timeline entry; cache `?v=20261216-fullscreens`; SW cache
  `clipforge-shell-v2.5.0`. QC 10/10
  (`tools-build/verify_fullscreens.js`).

- **Studio overlay clipping fix** (v2.4.1, 2026-12-16): owner
  screenshot showed the dashboard panel top cut off — title and
  Close half-hidden under the topbar, editor peeking below.
  Dashboard/publish/export were in normal flow inside the 100dvh
  overflow-hidden studio; they are now fixed centred modals below
  the 62px topbar (top: 62px+16px, max-height
  calc(100dvh - 62px - 32px), width min(1060px, 100vw-32px)),
  dim backdrop, internal scroll only, sticky header so title +
  Close are always fully visible. Analytics/calendar/account
  screens get the same max-height/internal-scroll/sticky-head
  treatment. Mobile: 12px top margin, full-height modal.
  APP_VERSION 2.4.0 → 2.4.1 with timeline entry; cache
  `?v=20261216-overlayfix`; SW cache `clipforge-shell-v2.4.1`.
  QC 10/10 (`tools-build/verify_overlayfix.js`).

- **Studio VEED-style editor layout** (v2.4.0, 2026-12-16): owner
  pointed at the VEED editor as the reference. Studio rebuilt in
  that layout language with ClipForge branding (orange accent, no
  VEED assets): 62px flat topbar (logo, editable project name,
  undo/redo, centre floating segmented pill Dashboard/Edit/Publish,
  primary Export), 64px icon rail (icon + 11px label, light-chip
  active), 380px white panel (20px title, full-width primary
  upload, secondary row, 3-column media thumbnail grid), warm
  off-white canvas stage with centred black canvas and floating
  white toolbar pill (ratio/Fit/Overlays), timeline only under the
  canvas column (Split left, centred transport, zoom + duration
  right, light lanes, thin orange playhead), properties as a
  contextual right slide-over shown on clip/text/caption selection
  with close button. Dashboard/analytics/calendar/account/publish/
  export restyled to the same flat system; dark theme is the
  matched dark version; mobile stacks rail/canvas/panel. All
  functionality, IDs and logic kept; minimal DOM restructure
  (segmented pill, main column wrapper, transport moved into the
  timeline toolbar). APP_VERSION 2.3.3 → 2.4.0 with timeline
  entry; cache `?v=20261216-veedui`; SW cache
  `clipforge-shell-v2.4.0`. QC 10/10 (`tools-build/verify_veed.js`).

- **Studio UI professional polish** (v2.3.3, 2026-12-16): owner
  asked for a more professional Studio UI. Dashboard is now a
  compact centred panel (max 1180px) with smaller template/start
  cards **4 per row**, 2-column recent/cloud lists, dashed empty
  states and tile quick-tools; editor chrome denser and refined
  to the concept images — compact 54px topbar, narrower rail/
  panels, 13.5px type, hairline borders, soft shadows, hover/
  active/focus-visible states, polished preview/transport/
  timeline/track headers, analytics/calendar/account screens
  matched. CSS override layer only; all IDs/functionality kept.
  APP_VERSION 2.3.2 → 2.3.3 with timeline entry; cache
  `?v=20261216-veedui`; SW cache `clipforge-shell-v2.3.3`.
  QC 10/10 (`tools-build/verify_studiopro.js`).

- **First-load flash fixed** (v2.3.2, 2026-12-16): opening a link
  used to paint the static Bengali header/footer (with a stale
  v1.4.0 footer badge) over an empty main area until the ~3.4MB
  `app.js` loaded and rendered the first page (`.page` is
  `display:none` until JS adds `.on`). Every shell now carries
  inline critical CSS + a branded boot skeleton (`#cf-boot`,
  theme-aware, noscript-hidden, 15s safety removal) covering the
  viewport; `app.js` fades it out right after the first `go()`
  render. Static footer badge updated to the current version.
  Service worker cache bumped to `clipforge-shell-v2.3.2`
  (network-first shell unchanged, so no stale shell is served).
  APP_VERSION 2.3.1 → 2.3.2 with timeline entry; cache
  `?v=20261216-bootfix`. QC 10/10
  (`tools-build/verify_bootfix.js`).

- **Account live — Firebase wired** (v2.3.1, 2026-12-16): the
  optional Studio account is now really on. Firebase project
  **`clipforge-f71da`** (Spark/free only): Google + Email/Password
  auth enabled, `clipforge-ais.pages.dev` an authorized domain,
  Firestore in `asia-south1` with this repo's owner-only
  `firestore.rules` published, and the public web config set in
  `CLIPFORGE_FIREBASE_CONFIG` (`assets/app.js`). Sign in from
  Studio → Account; cloud projects store project JSON only,
  media files are never uploaded. Privacy Policy (new section 8)
  and Cookie Policy (new section 5) now cover the account in
  bn/en/hi, with the English text as fallback in the other 7
  languages; policy date 16 December 2026. APP_VERSION
  2.3.0 → 2.3.1 with timeline entry; cache
  `?v=20261216-firebase`. Quality-gated by
  `tools-build/verify_firebase_wire.js` (10/10 before publish).

- **Studio Phase 4** (v2.3.0, 2026-12-16): optional account +
  cloud projects (Firebase **Spark/free only**, no Blaze) and PWA
  install. Studio left rail gains **Account**: Google or
  email/password sign-in, profile name, cloud projects (save the
  current project, open/delete from any device), favourite +
  recent tools synced to the account; the dashboard shows cloud
  projects when signed in and session projects when not. **Media
  files are never uploaded** — a cloud project stores only the
  project JSON (timeline/text/captions/brand/calendar + media
  filenames; re-add media by filename after opening). Firebase
  SDK lazy-loads from Google's CDN only when the Account screen
  is first opened. (At v2.3.0 the screen honestly showed "setup
  pending" until the owner finished Firebase setup; the config
  was wired in v2.3.1 — see above.) Every tool stays free
  without an account. PWA: `manifest.webmanifest` + 192/512
  icons + `sw.js` (network-first shell cache, `/api/` never
  cached, updates always win), install button on the Account
  screen when the browser offers it. Core UI bn/en/hi full +
  main labels in es/pt/fr/de/ar/id/ur, light/dark/RTL/mobile.
  APP_VERSION 2.2.0 → 2.3.0 with timeline entry; cache
  `?v=20261216-studio4`. Quality-gated by
  `tools-build/verify_studio4.js` (10/10 before publish).
  Note: Firebase Auth remembers sign-in on the device (its own
  storage) — covered in the Privacy/Cookie pages since v2.3.1.

- **Studio Phase 3** (v2.2.0, 2026-12-16): analytics screen
  (concept 04) reading the owner's real YouTube channel stats +
  recent uploads with views via the existing GIS token flow
  (shared `toolState.ytup` token, same client/scopes; honest
  connect/loading/empty/error states, no fake numbers); publish
  calendar (month grid Monday-first, add title/date-time/platform;
  YouTube entries upload the exported result with a real
  `publishAt` schedule through the uploader, Facebook/Instagram/
  TikTok entries are clearly labelled local plan entries; stored
  in session + project JSON, no localStorage); keyframe-lite
  animation on clips and text overlays (zoom in/out, slide, fade)
  applied in preview (CSS transform/opacity) and export (FFmpeg
  zoompan / scale+crop per-frame x / fade; text PNG overlay
  alpha/scale/slide expressions); preview transition crossfade
  (dual-video fade/slide/zoom during the xfade window, matching
  export); publish centre states exact Meta App Review /
  TikTok audit requirements, still no fake publish. Core UI
  bn/en/hi full + main labels in es/pt/fr/de/ar/id/ur (rest
  English fallback), light/dark/RTL/mobile. APP_VERSION
  2.1.1 → 2.2.0 with timeline entry; cache `?v=20261216-studio3`.
  Quality-gated by `tools-build/verify_studio3.js` (10/10 incl.
  native FFmpeg keyframe+transition+text-anim export, before
  publish). Note: YouTube connect on the Cloudflare Pages origin
  needs that origin added to the OAuth client's authorized
  JavaScript origins (Google Cloud console, owner account).

- **Cloudflare Pages ready** (v2.1.1, 2026-12-16): owner approved
  moving hosting to Cloudflare Pages (free, commercial/AdSense OK,
  no 100-deployments/day cap like Vercel Hobby). Repo now deploys
  on BOTH hosts from the same GitHub push: `functions/api/fetch.js`
  is the Cloudflare Pages Function twin of the Vercel `api/fetch.js`
  Archive.org proxy (same strict https archive.org/*.archive.org
  allowlist, per-hop redirect re-validation, streaming, CORS,
  range forwarding; route `/api/fetch` unchanged, so app code did
  not change), and `_headers` mirrors `vercel.json` (assets cached
  1 day + stale-while-revalidate, nosniff + referrer policy; HTML
  revalidated by default). No `_redirects` needed: folder
  `index.html` clean URLs, trailing-slash redirects and `404.html`
  are native to Pages. APP_VERSION 2.1.0 → 2.1.1 with timeline
  entry; cache `?v=20261216-studio3`. Quality-gated by
  `tools-build/verify_cloudflare.js` (10/10 before publish).
  Cloudflare project creation itself is a one-time dashboard step
  (see Deploy section); until it is connected, Vercel keeps
  serving the live site.

- **Studio Phase 2** (v2.1.0, 2026-12-15): transitions between
  clips (fade/slide/zoom via FFmpeg xfade + acrossfade, per-join
  selector + length, timeline badge), template gallery (Shorts
  9:16, Lecture 16:9, Story episode, Product promo) + brand kit
  (logo overlay position/size, brand colour, default text
  size/colour, intro/outro text; saved in project JSON, logo file
  re-linked by name), captions track (SRT import up to 250 cues,
  cue list editing, classic/bold/minimal style presets, burn-in on
  export), real WebAudio waveform peaks for music/clip audio
  (decorative fallback labelled when decode fails) + multi-frame
  filmstrip thumbnails, full timeline sequence preview (plays clips
  in order, timed text/caption overlays, moving playhead,
  pause/seek), project dashboard start screen (recent projects this
  session, new-project templates, quick tools; no fake storage).
  Standalone full-screen app unchanged. APP_VERSION 2.0.0 → 2.1.0
  with timeline entry; cache `?v=20261215-studio2`. Quality-gated
  by `tools-build/verify_studio2.js` (10/10 incl. native FFmpeg
  transition+captions+logo export test, before publish).

- **Studio UI v2** (v2.0.0, 2026-12-15): `/studio/` rebuilt to match
  the owner's concept image — full-width professional editor
  workspace (breaks out of the page column): compact top bar
  (logo, Undo/Redo, project name, Export, orange Publish), left
  BUILD icon rail with orange active state + clip/duration footer,
  media panel with import-source cards (device, Drive/Archive/URL
  via uploader, Record), large centre preview with safe-area
  guides, Fit/Overlays chips and transport bar (play/pause,
  timecode, ratio switch), right grouped properties (selected
  clip header, Transform trim, speed/volume/fade/filter), bottom
  timeline with time ruler + playhead handle, track headers
  (VIDEO/TEXT/AUDIO/CAPTIONS), filmstrip clip thumbnails, teal
  text blocks, blue audio waveform, green caption blocks, zoom
  slider. SEO landing content moved below the workspace. All
  Phase 1 functionality unchanged. APP_VERSION 1.9.0 → 2.0.0
  with timeline entry; cache `?v=20261215-studioui2`. Built by
  `tools-build/build_studio_ui2.py`; quality-gated by
  `tools-build/verify_studio.js` (10/10, incl. concept-structure
  checks, before publish).

- **ClipForge Studio Phase 1** (v1.9.0, 2026-12-15): new `/studio/`
  workspace — media bin, multi-track timeline (video/text/audio rows,
  drag reorder + move buttons, trim, split at playhead, duplicate,
  delete), text overlays with timing/position/size/colour (canvas
  PNG overlay, Bengali/Hindi safe), background music + mute-original,
  per-clip speed/volume/fade/filter, 16:9/9:16/1:1 canvas, undo/redo,
  project JSON save/load (media re-linked by filename), FFmpeg WASM
  export (per-clip segment encode with silent-track fallback, concat,
  text/music final pass) to the download-wait page, publish centre
  (YouTube via the existing uploader queue; Facebook/Instagram/TikTok
  honestly marked review-needed, no dead buttons). Home banner,
  mega-menu Studio tab, footer link, per-page Studio branding.
  Core strings 10 languages (`STUDIO_UI`), SEO prose bn/en/hi +
  static JSON-LD/noscript, sitemap 55 → 56 URLs. APP_VERSION
  1.8.0 → 1.9.0 with timeline entry; cache `?v=20261215-studio2`.
  Built by `tools-build/build_studio.py` (+ `studio_block.js`,
  `studio_i18n.js`, `studio.css`); quality-gated by
  `tools-build/verify_studio.js` (10/10 required before publish).

- **YouTube Uploader feature batch** (v1.8.0, 2026-12-15):
  Archive.org in-app search (advancedsearch + metadata APIs send
  CORS `*`, so browser-direct; the chosen file still imports
  through the restricted `/api/fetch` proxy), ClipForge tool
  result → YouTube handoff (per-part + all-parts buttons on
  Results, button on the download page for video outputs;
  in-memory File, title prefilled), first comment after upload
  (`commentThreads.insert`, force-ssl; pinning stays Studio-only,
  noted in UI), duplicate warnings (queue/session/recent,
  non-blocking), local title score with tips (live while typing),
  auto chapter suggestions from silence gaps (WebAudio decode,
  200 MB cap, editable rows), thumbnail desktop+mobile preview
  mock. DEFERRED honestly: Dropbox/OneDrive import (needs
  separate app registration with Dropbox/Microsoft; UI note says
  so, no dead buttons) and end screens/cards (YouTube API does
  not support them; FAQ says use Studio). Core strings 10
  languages (`YT7_UI`), SEO/FAQ bn/en/hi + static JSON-LD.
  APP_VERSION 1.7.2 → 1.8.0 with timeline entry; cache
  `?v=20261215-studio2`. Checked by
  `tools-build/verify_yt_batch18.js`.

- **YouTube Uploader Archive.org import** (v1.7.2, 2026-12-15):
  owner wanted to import an Archive.org video link
  (`archive.org/download/...mp4`). Archive.org and its
  `dn*.us.archive.org` redirect send no CORS headers, so the
  browser cannot fetch them directly. New restricted Vercel
  serverless proxy `api/fetch.js` (GET/HEAD `?url=`): STRICT
  allowlist — https on `archive.org` / `*.archive.org` only,
  credentials rejected, every redirect hop re-validated, other
  hosts get 403 JSON; streams upstream (no whole-file buffer),
  forwards content-type/length/disposition/range, adds CORS.
  URL import routes Archive.org links through `/api/fetch`,
  other direct links stay browser-direct. UI note + FAQ updated
  (note 10 languages, FAQ bn/en/hi + static JSON-LD).
  NOTE: the proxy serves public Archive.org files only, and its
  bandwidth counts against the Vercel project (Hobby limits
  apply; `maxDuration` 60s in `vercel.json`).
  APP_VERSION 1.7.1 → 1.7.2 with timeline entry; cache
  `?v=20261215-ytarchive`. Checked by
  `tools-build/verify_yt_archive.js`. Owner test: paste the
  Archive.org link into URL import.

- **YouTube Uploader OAuth scope fix** (v1.7.1, 2026-12-15): owner
  connect hit Google Error 400 `invalid_request` — "scopes that
  cannot be requested together" (`youtube.*` + `drive.file` in one
  request). Fix: separate token requests. Connect asks only for
  YouTube scopes (`youtube.upload`/`readonly`/`force-ssl`); Drive
  import requests only `drive.file` on click (incremental
  authorization, second popup). Picker + Drive download use the
  Drive token, YouTube upload/stats the YouTube token; both
  memory-only, Disconnect revokes both. Drive denial shows a banner
  with the reason and leaves the YouTube connection intact. UI note
  updated in all 10 languages (`YT5_UI`). APP_VERSION 1.7.0 → 1.7.1
  with timeline entry; cache `?v=20261215-ytscopes`. Checked by
  `tools-build/verify_yt_scopes.js`. Owner retest: refresh, Connect
  (YouTube only), Import from Google Drive (second permission
  popup), pick a file.

- **YouTube Uploader Drive + URL import** (v1.7.0, 2026-12-15):
  "Import from Google Drive" (Picker API, video mime types,
  multiselect; public referrer-restricted browser key + app id
  1093486741130; new `drive.file` scope, so Google asks Drive
  permission on connect) and "Import from URL" (direct video file
  links only, streamed download with progress + cancel, filename from
  content-disposition/URL, honest CORS / not-a-video / HTTP errors;
  YouTube/Facebook page links do not work). Imported files download
  to the browser first, then join the upload queue — no ClipForge
  server in between; large files take longer/use memory. Progress and
  errors use the v1.6.1 banner plus an import card in the studio side
  column. Core strings in all 10 languages (`YT4_UI`); SEO about + FAQ
  in bn/en/hi with English fallback, static FAQ JSON-LD updated.
  APP_VERSION 1.6.2 → 1.7.0 with timeline entry; cache
  `?v=20261215-ytimport`. Checked by
  `tools-build/verify_yt_import.js`. Owner test: reconnect (Drive
  permission), pick a small Drive video, try a direct .mp4 URL.

- **YouTube Uploader file-select fix** (v1.6.2, 2026-12-15): owner
  screenshot showed connected channel but choosing a video added
  nothing — queue stayed "No videos yet", validation said "Choose a
  video file first." Root cause in `ytBind`: `var files=input.files;
  input.value="";` — `input.files` is a LIVE FileList in Chrome, so
  clearing the value emptied it before the length check. Fix: copy
  first (`Array.prototype.slice.call(input.files||[])`), then clear;
  drag-drop handler copies the same way. Audited every other
  `input.value=""` in app.js: merge/slideshow/generic pickers already
  slice-copy, single-file pickers capture the File object before
  clearing — only the YouTube picker had the bug. APP_VERSION
  1.6.1 → 1.6.2 with timeline entry; cache
  `?v=20261215-ytimport`. Checked by
  `tools-build/verify_yt_fileselect.js` (incl. live-FileList
  regression simulation). Owner retest: refresh, Add videos — file
  appears in queue with title auto-filled, then Upload.

- **YouTube Uploader upload-feedback fix** (v1.6.1, 2026-12-15): owner
  test showed pressing Upload gave no visible feedback. Root cause:
  validation silently disabled the button (small hint only), progress
  lived in the side queue with the % text never updating, queue items
  never rendered their error text, and the message/done cards rendered
  below the whole studio grid, off-screen from the button. Fix: a
  prominent banner directly above the Upload button shows starting →
  live % → success link, or the real Google error (parsed reason +
  message, e.g. insufficientPermissions/uploadLimitExceeded, quota/auth
  friendly text kept) with a Retry button; the button stays clickable
  so validation explains itself in the banner and scrolls into view;
  queue items show error text + retry; run button shows spinner + %.
  New strings in all 10 languages (`YT3_UI`). APP_VERSION 1.6.0 → 1.6.1
  with timeline entry; cache `?v=20261215-ytfeedback`. Built by
  `tools-build/build_yt_feedback.py`; checked by
  `tools-build/verify_yt_feedback.js`. Real OAuth/upload still needs
  the owner retest.

- **YouTube Uploader studio** (v1.6.0, 2026-12-15): the uploader became a
  complete professional studio — left metadata form / right preview +
  queue on desktop, stacked on mobile. Added: custom thumbnail upload
  (`thumbnails.set`, verified-channel limit stated, link to Thumbnail
  Maker), scheduled publish (`publishAt`, uploads private), playlist
  pick/create + add after upload, SRT captions insert with language,
  chapters helper appended to the description, channel switcher with
  stats (subs/views/videos) and recent uploads with view counts, bulk
  queue (multiple files, per-item title/privacy, sequential resumable
  uploads, per-item progress/status/cancel, quota warning), metadata
  templates (session-only + JSON export/import, no localStorage per the
  cookie policy), a local title/description/tags helper (labelled not
  AI), session upload history, and a split-then-upload bridge to the
  Video Splitter. Scope gained `youtube.force-ssl` (needed for
  captions/playlists/thumbnails), so connected users re-consent on next
  connect; Client ID unchanged, token still memory-only. Core UI strings
  in all 10 languages (`YT2_UI`), prose bn/en/hi + English fallback.
  APP_VERSION 1.5.0 → 1.6.0 with timeline entry; cache
  `?v=20261215-ytfeedback`. Built by `tools-build/build_yt_studio.py`
  (+ `yt_studio_block.js`, `yt_studio.css`); checked by
  `tools-build/verify_yt_studio.js`. Real OAuth/upload still needs the
  owner test as a test user.

- **YouTube Uploader tool** (45 total, v1.5.0, 2026-12-15): connect your own
  YouTube channel with Google Identity Services (public Client ID from the
  `deshexam-youtube` Cloud project, no secret in the app) and upload a video
  straight from the browser to YouTube via the Data API v3 resumable protocol
  (8 MB chunks, progress, cancel) with title, description, tags, category,
  privacy (private default) and made-for-kids. Access token lives in tab
  memory only; no ClipForge server sees the file. Honest limits stated in
  UI/FAQ: consent screen is in Google Testing mode (only approved test users
  can connect), unverified-app uploads may be locked private by YouTube until
  the app audit, shared quota ≈6 uploads/day. Full home-style landing + SEO
  (bn/en/hi prose, core UI in all 10 languages), Reels & Social category,
  new All Tools card (1,682 cards, 25 available, planned still 1,657),
  sitemap 54 → 55 URLs, APP_VERSION 1.4.0 → 1.5.0 with timeline entry.
  Generated by `tools-build/build_yt.py` (+ `yt_block.js`, `yt.css`,
  `yt_content.json`); checked by `tools-build/verify_yt.js`. Real OAuth/upload
  needs an owner test as a test user (differentstudy2@gmail.com).

- **10 new tools** (44 total, 2026-12-15): Ringtone Maker (15/30/40s presets,
  fade in/out, MP3 out — iPhone .m4r note stated honestly), Audio Merger
  (up to 20 files, formats/sample rates normalized, one MP3), Bass Booster
  (+5/+10/+15 dB presets or 0–20 dB slider, MP3 or MP4, distortion warning),
  Image Resizer (width/height, aspect lock, presets incl. passport size,
  JPG/PNG/WebP), QR Code Generator (text/URL, size, error-correction level,
  colours, PNG — bundled MIT qrcode-generator by Kazuhiko Arase in
  `assets/qrcode.js`, loaded on demand, text never leaves the device),
  PDF to Image (pdf.js from CDN on first use, page range, scale, JPG/PNG,
  ZIP for several pages; password PDFs refused honestly), Image to PDF
  (up to 50 images, A4/Letter/fit, margins, hand-rolled PDF writer with
  embedded JPEGs), Video Filters (9 presets + brightness/contrast, preview
  frame, MP4), Meme Maker (top/bottom text on canvas, Bengali/Hindi safe,
  JPG/PNG) and Intro Maker (title/subtitle, 4 gradient themes, 3/5/8s,
  1920×1080 or 1080×1920, optional music, canvas frames encoded to MP4).
  Each has the full home-style landing page (hero word-wave, animated demo,
  bento/use-rows/how/formats/tips/why-table/10 FAQs/related/guide, bn/en/hi),
  its All Tools card now links to its own page; planned cards 1,667 → 1,657,
  live tools 34 → 44, sitemap 43 → 53 URLs. Generated by
  `tools-build/build_batch3.py` (+ `batch3_block.js`, `batch3.css`,
  `batch3_content_{a,b}.json`); checked by `tools-build/verify_batch3.js`.

- **Home-style quality on all 34 tool pages** (2026-12-15): the Volume Adjust
  treatment is now the shared template for every tool — two-column landing
  hero (pill badge, keyword H1 with gradient accent and a looping word-wave,
  primary file-picker CTA, "how it works" ghost CTA, trust list) beside a
  dark editor demo panel with a per-tool animated visual (crop frame,
  waveform, size bars, REC dot, spinning icon or timeline), floating chips
  and a format strip, then bento feature cards, use-rows with tag chips,
  the plain home how-grid, formats/limits, tips, a per-tool
  "choosing the right settings" guide paragraph (new unique bn/en/hi SEO
  content, also in each page's `<noscript>`), why-ClipForge table, 10 FAQs,
  related tools and the filmstrip CTA — all in the category's colour
  grading (cut violet→blue, size teal→green, social magenta→violet, sound
  pink→orange, effects blue→cyan, create amber→red), bn/en/hi, light/dark.
  Full animation layer on every tool page: staggered hero entrance (replays
  on navigation, never after a file loads), drifting category orbs and
  particles, scroll reveal, hover micro-interactions, button shine/pulse —
  playing even under `prefers-reduced-motion` on tool pages, per owner
  request. Tool categories now cover all 34 tools in the footer/related
  links (batch-2 tools were missing). Counts unchanged: 34 live tools,
  1,681 directory cards, 1,667 planned, 77 AI. Generated by
  `tools-build/build_rollout.py` (+ `rollout_content.py`, `rollout.css`);
  checked by `tools-build/verify_rollout.js` (34 tools × 3 languages),
  `verify_landing.py` and `verify_directory.js`.

- **Volume Adjust in the home-page style** (2026-12-15): `/volume-adjust/`
  alone now uses the home page's design language — two-column landing hero
  (pill badge, accent headline, CTAs, trust list) beside a dark editor demo
  with an animated volume waveform/slider/timeline and floating chips, format
  strip, bento feature cards, use-rows, plain home how-grid and the filmstrip
  CTA panel, in the sound category's pink→orange grading; bn/en/hi, light/dark,
  reduced-motion respected. The other 33 tool pages are unchanged; counts
  unchanged: 34 live tools, 1,681 directory cards, 1,667 planned. Generated by
  `tools-build/build_volume_home.py`; checked by
  `tools-build/verify_volume_home.js`.

- **Volume Adjust animation layer** (2026-12-15): staggered hero entrance, drifting orbs/particles, livelier editor demo (wave bars, pulsing arcs, JS timecode + % label synced to the slider), IntersectionObserver scroll reveal, hover micro-interactions — scoped to `/volume-adjust/` only, `prefers-reduced-motion` safe.
- **Richer, colour-graded landing pages** (2026-12-15): each of the 34 tool
  pages now carries its category's colour palette (cut = violet→blue,
  size/format = teal→green, Reels/social = magenta→violet, sound =
  pink→orange, effects = blue→cyan, create = amber→red) across the animated
  gradient hero (glass trust badges, floating orbs, gradient headline),
  section eyebrows with gradient underlines, tinted alternating sections and
  the closing CTA band — light and dark, `prefers-reduced-motion` respected.
  New per-tool content in bn/en/hi: 4 use-case cards, supported formats &
  limits (input/output chips + honest note), 4 practical tips, 2 deeper about
  paragraphs, a "Why ClipForge?" comparison table (upload / watermark /
  account / free limits / language vs typical online tools, no named
  competitors), FAQs raised 6 → 10 per tool, and a bigger two-button CTA
  (use this tool / see all tools). JSON-LD FAQPage updated to 10 questions
  (static English + re-emitted per language), richer `<noscript>` summaries,
  titles/descriptions unchanged, sitemap `lastmod` 2026-12-15. Counts
  unchanged: 34 live tools, 1,681 directory cards, 1,667 planned. Generated
  by `tools-build/build_landing2.py`; checked by `tools-build/verify_render2.js`
  (34 tools × 3 languages) and `tools-build/verify_landing.py`.

- **Studio landing pages for all 34 tools** (2026-12-15): every tool page is now
  a full landing page — gradient hero with keyword H1, trust badges (free / no
  upload / no sign-up / runs in browser) and format tags, the work area right
  below it, a 6-card feature grid, 3-step "how it works", a rich 2–3 paragraph
  about, 6 FAQs (accordion), related tools and an All Tools CTA band — all in
  bn/en/hi, light/dark, responsive. SEO: unique title (≤62 chars) and meta
  description per page, OG/Twitter, canonical, JSON-LD `@graph`
  (SoftwareApplication + FAQPage + HowTo + BreadcrumbList, English in the static
  HTML and re-emitted in the current language by the app), a `<noscript>`
  content summary, sitemap `lastmod` 2026-12-15 (43 URLs). Counts unchanged:
  34 live tools, 1,681 directory cards, 1,667 planned. Generated by
  `tools-build/build_landing.py`; checked by `tools-build/verify_landing.py`
  and `tools-build/verify_render.js`.

- **9 new tools** (34 total, 2026-12-15): MP4 to MP3, MOV to MP4, WebM to MP4,
  GIF to MP4, Compress MP4, Video Speed Changer, Add Music to Video,
  Add Subtitles (SRT burn-in drawn on canvas with the page fonts, so Bengali and
  Hindi subtitles render correctly; up to 250 cues) and Image Compressor
  (browser canvas, no FFmpeg). Their All Tools cards now link to their own pages;
  planned cards 1,671 → 1,667, live tools 25 → 34, sitemap 34 → 43 URLs.

- **10 new tools** (25 total): trimmer, crop, resize, mute, add text, thumbnail maker,
  slideshow maker, screen recorder, webcam recorder, voice changer — each with its own
  URL, SEO copy and bn/en/hi translations.
- **All Tools directory** at `/all-tools/` with the full roadmap (above): expanded
  2026-12-15 from 180 cards in 8 niches to 1,681 cards in 48 niches, no duplicate
  names, bn/en/hi labels for every niche.
- **Footer redesign:** category tool cards (Cut & Join, Size & Format, Reels & Social,
  Sound, Effects, Create & Record) plus a separate main-site widget (brand, site links,
  legal links), styled to match the header.
- **Light/dark theme:** header toggle, defaults to the device `prefers-color-scheme`;
  the choice lasts for the session (the cookie policy states settings are not stored).

## Project structure

```
index.html                  Home / landing page
<tool-slug>/index.html      One real URL per tool (SEO), same app, opens on that tool
all-tools/                  All Tools directory (live tools + roadmap)
guide/ about/ privacy-policy/ terms-of-service/ contact/ disclaimer/ cookie-policy/
assets/app.css              Shared styles
assets/app.js               Shared app (all 45 tools, i18n bn/en/hi, routing)
assets/favicon.svg
404.html  sitemap.xml  robots.txt
vercel.json                 Vercel config (clean URLs, trailing slash, cache/security headers)
api/fetch.js                Vercel serverless Archive.org import proxy (strict allowlist)
functions/api/fetch.js      Cloudflare Pages Function twin of the same proxy (/api/fetch)
_headers                    Cloudflare Pages headers (mirrors vercel.json)
firebase.json  .firebaserc  Firebase Hosting config
```

Each page is a real HTML file with its own `<title>`, meta description, canonical URL,
Open Graph/Twitter tags and JSON-LD `@graph` (SoftwareApplication + FAQPage + HowTo +
BreadcrumbList for tool pages), reusing the SEO copy built into the app. In-app navigation updates the URL to the real path
(`PAGE_SLUGS` in `assets/app.js`), so deep links, refresh and the back button all work.
Results/download states stay on `#results` / `#download` hashes.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

Any static file server works. Serve from the repository root — asset paths are relative,
so the site also works from a sub-path, but canonical/sitemap URLs assume the domain root.

## Deploy: GitHub → Cloudflare Pages (chosen host) / Vercel (test)

Current state: the repo is on GitHub (differentstudy2/clipforge) and the Vercel test
deployment is live at https://clipforge-azure-phi.vercel.app/. Every push to `main`
redeploys Vercel automatically. On 2026-12-16 the owner chose **Cloudflare Pages**
as the hosting platform (free tier allows commercial use/AdSense, unlimited
bandwidth, far higher deploy limits than Vercel Hobby's 100 deployments/day, which
blocked a deploy on 2026-12-15). The repo is prepared for both hosts; once the
Cloudflare project below is connected, every push to `main` auto-deploys there too,
and the custom domain can be attached in the Cloudflare dashboard (free SSL).

### 1. Push to GitHub

```bash
git push origin main
```

(First-time setup: create the empty `clipforge` repository on GitHub — do not initialise
it with a README — then `git remote add origin https://github.com/differentstudy2/clipforge.git`
and `git push -u origin main`.)

### 2. Test on Vercel

Already connected. For a fresh setup: vercel.com → **Add New → Project** → import the
`clipforge` GitHub repository, framework preset **Other**, no build command, root served.
Test every tool on phone and desktop — especially Screen/Webcam Recorder, which need
camera/screen permission on a real device.

### 3. Connect Cloudflare Pages (one-time, dashboard)

1. dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git** → authorise GitHub → pick `differentstudy2/clipforge`.
2. Production branch: `main`. **Build command: none** (leave empty).
   **Build output directory: `/`** (repository root). No framework preset.
3. **Save and Deploy.** Pages serves the static site, auto-detects
   `functions/` (the `/api/fetch` Archive.org proxy) and applies `_headers`.
   Every later push to `main` redeploys automatically; other branches get
   preview URLs.
4. Optional: **Custom domains** tab → add the real domain (free SSL automatic),
   then replace the `clipforge.example.com` placeholder (checklist below) and
   add the new origin to the Google OAuth client + Drive Picker key referrers.

Notes: no `_redirects` file is needed — folder `index.html` pages, trailing-slash
redirects and `404.html` work natively on Pages. The Vercel deployment keeps
working from the same repo (`api/fetch.js` + `vercel.json` are untouched), so
both hosts can run side by side during the move.

### 4. Go live on Firebase Hosting (alternative, not chosen)

1. Create a project at console.firebase.google.com and enable **Hosting**.
2. Put your project ID in `.firebaserc` (replace `YOUR_FIREBASE_PROJECT_ID`).
3. Install the CLI once: `npm install -g firebase-tools`, then `firebase login`.
4. From this folder: `firebase deploy --only hosting`.
5. Add your custom domain in Firebase Console → Hosting → **Add custom domain**
   (free SSL is automatic).

> The site is fully static and all processing is client-side, so both Vercel's and
> Firebase's free tiers are enough. There is no server cost per user.

## Account & cloud projects (Firebase, free Spark only)

Optional sign-in for Studio cloud projects. No paid plan: stay on
the **Spark** plan; do not enable Blaze.

**Setup DONE (2026-12-16):** project **`clipforge-f71da`** —
Google + Email/Password auth enabled, `clipforge-ais.pages.dev`
authorized, Firestore `asia-south1` created with `firestore.rules`
published, web config in `CLIPFORGE_FIREBASE_CONFIG`
(`assets/app.js`). The steps below are kept as the record / for a
future domain or project move:

1. Go to console.firebase.google.com → **Add project** (e.g.
   `clipforge`), Analytics optional/off. Confirm plan = Spark.
2. **Build → Authentication → Get started** → enable **Google**
   and **Email/Password** providers.
3. Authentication → **Settings → Authorized domains**: add
   `clipforge-ais.pages.dev` (and your real domain later;
   `localhost` is already there).
4. **Build → Firestore Database → Create database** → production
   mode → location `asia-south1` (Mumbai) or nearest.
5. Firestore → **Rules**: paste the contents of `firestore.rules`
   from this repo (owner-only: each user reads/writes only
   `users/{their uid}` and its `projects` subcollection) →
   **Publish**.
6. Project settings (gear) → **Your apps → Web (`</>`)** → register
   app `ClipForge Web` (no Hosting needed) → copy the
   `firebaseConfig` object.
7. In `assets/app.js` find `CLIPFORGE_FIREBASE_CONFIG=null` and
   replace `null` with that config object
   (`{apiKey,authDomain,projectId,appId,...}` — this web config is
   public by design, not a secret; the rules above are the lock).
   Bump cache `?v=` in all `index.html`, push — Cloudflare
   deploys automatically. The Account screen then shows real
   sign-in instead of "setup pending".

Data model: `users/{uid}` = {name, email, favourites[],
recentTools[], updatedAt}; `users/{uid}/projects/{id}` =
{name, aspect, clips, updatedAt, data} where `data` is the Studio
project JSON string (media filenames only, never media files).
Spark quotas (50k reads/20k writes a day, 1 GiB stored) are far
above early use; project JSON over ~900 KB is refused in the UI
with an honest error instead of failing silently.

## Before launch checklist

- [ ] **Replace the placeholder domain.** Canonical tags, Open Graph URLs, `sitemap.xml`
      and `robots.txt` currently use `https://clipforge.example.com`. Replace it with the
      real domain everywhere:
      `grep -rl clipforge.example.com . | xargs sed -i 's|https://clipforge.example.com|https://YOUR-DOMAIN|g'`
      (on macOS use `sed -i ''`). Then redeploy.
- [ ] Submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console.
- [ ] Confirm the contact email on `/contact/` is the public support address you want.
- [ ] Test all 45 tools with a real video on a phone (first run downloads the ~31 MB
      FFmpeg engine; large files should use fast-copy mode where offered), including
      Screen/Webcam Recorder permissions.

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

## Categories and home widgets (2026-12-15)

The 45 live tools are divided into **7 categories**, each tool in exactly one
(canonical lists in `TOOL_CATS` in `assets/app.js`; counts in the footer, mega
menu and home widgets are computed from those lists — never push batch tools
into the lists a second time, that caused duplicate entries):

| Category | Tools |
| --- | --- |
| কাটা ও জোড়া / Cut & Join | 5 |
| মাপ ও ফরম্যাট / Size & Format | 9 |
| Reels ও সোশ্যাল / Reels & Social | 5 |
| শব্দ / Sound | 8 |
| ইফেক্ট / Effects | 6 |
| তৈরি ও রেকর্ড / Create & Record | 5 |
| ছবি ও PDF / Image & PDF | 6 |

The home page also carries separate widgets above the full tool grid: a stats
strip (45 free tools, 0 uploads, 0 accounts, 10 languages), a category showcase
(gradient card per category with tool-name chips), Popular tools (8 hand-picked)
and New tools (the Batch 3 ten, with a নতুন/New badge) — all in the 10 UI
languages, light/dark, category colour grading throughout.

## Notes

- Languages (2026-12-15): 10 UI languages — English (default), বাংলা, हिन्दी,
  Español, Português, Français, Deutsch, العربية (RTL), Bahasa Indonesia,
  اردو (RTL). Core UI (header/home/widgets, all 45 tool names/descriptions,
  work areas, download page, footer, legal text, All Tools labels) is fully
  translated per language; per-tool landing SEO prose (about/use-cases/tips/
  FAQ/guide) exists in bn/en/hi and falls back to English in the other seven,
  with section headings/labels translated. First visit auto-detects from the
  browser's language settings (`navigator.languages`, closest supported match,
  e.g. es-MX→es, bn-IN→bn; no match → English). No IP geolocation, nothing
  stored: a manual switcher choice overrides for the session only, reopening
  re-detects (per the cookie policy). Per-language URLs/hreflang are a later
  SEO step once the owner provides the domain.
- The FFmpeg core is fetched from a public CDN (jsDelivr, with unpkg fallback) at
  runtime, so the first split/conversion needs an internet connection.
- Reverse video is limited to clips up to 60 seconds (browser memory).
- Screen/Webcam Recorder output format depends on browser support (MP4 where available,
  otherwise WebM).
- Asset cache-busting: `assets/app.js` and `assets/app.css` are cached for a day
  (see `vercel.json`), so every page links them with a version query
  (`?v=20261216-overlayfix`). Bump that version in all `index.html` files whenever
  `app.js`/`app.css` change, or returning visitors keep the old files.
- 2026-12-15 footer upgrade: main footer panel restyled (gradient backdrop,
  drifting orbs, top accent line, larger brand lockup + tagline, glass trust
  badges with icons and a data-derived tool count, Popular tools column,
  contact mailto, back-to-top button); category widget rows unchanged (5/row).
- 2026-12-15 language upgrade: English default + browser-language
  auto-detection on first visit; 7 languages added (es/pt/fr/de/ar/id/ur,
  ar/ur RTL) with full core-UI translation (1,432 strings each); landing SEO
  prose falls back to English outside bn/en/hi. Cache `?v=20261215-lang10`.
- 2026-12-15 per-tool header/footer branding: on tool pages the header shows
  a category-coloured tool icon+name chip beside the ClipForge brand, the
  mega-menu and footer links mark the current tool, and the footer brand area
  becomes a "ClipForge · <Tool>" lockup with the tool's one-line description.
  Home/non-tool pages keep generic branding; updates on SPA navigation and
  language switch, all 44 tools × 10 languages. Cache `?v=20261215-toolbrand`.
- 2026-12-15 per-tool branding REPLACEMENT (owner correction, supersedes the
  chip version above): on tool pages the ClipForge brand itself is replaced
  by the tool's icon + name in header and footer (category gradient), footer
  description becomes the tool's one-line description, so each tool feels
  like its own separate site. No side chip, no "ClipForge · <Tool>" lockup;
  copyright line keeps ClipForge. Home/non-tool pages keep generic brand;
  current-tool menu/footer highlight unchanged. Cache `?v=20261215-updates`.
- 2026-12-15 header nav into mega menu (owner request): the Home/Split/Results/All tools/Guide pill left the header bar and now sits as the top row of the Tools mega menu, with its numbered badges, active-page state and Split/Results dots intact in all 10 languages. Header keeps brand (per-tool replacement on tool pages), Tools button, language switcher and theme toggle. Cache `?v=20261215-updates`.

- 2026-12-16 Analytics Pro (v2.9.0): /studio/analytics/ rebuilt
  to owner design file (channel header, KPI cards, flagship/
  realtime/traffic/geo/format charts, 5 tabs, top-videos table,
  audience heatmap, revenue, scheduled queue + reschedule, video
  inspector; SVG charts, no Tailwind/Chart.js). Real channel +
  recent-upload data; rest example content badged Upcoming.
  QC 10/10. Cache `?v=20261216-analyticsreal`.
- 2026-12-16 MdjMiah Studio (v2.8.3): Studio renamed MdjMiah,
  app-shell fixed header (only work area scrolls), wider rail/
  panel/content, profile avatar at header far right. QC 10/10.
  Cache `?v=20261216-mdjmiah`.
- 2026-12-16 Studio rail scroll (v2.8.2): rail overflow-y auto,
  thin hover scrollbar, items never shrink, labels whole, active
  item into view. QC 10/10. Cache `?v=20261216-railscroll`.
- 2026-12-16 Studio header flush + rail icons (v2.8.1): topbar
  sticky top:0, zero top gap; Analytics/Calendar/Account icons.
  QC 10/10. Cache `?v=20261216-stickyhead`.
- 2026-12-16 Studio VEED-style panels (v2.8.0): rail AI Tools/
  Video/Audio/Image/Subtitles/Text/Elements/Brand Kit/Settings;
  functional presets/backgrounds/silence-trim/Archive stock/
  settings, mock labelled Upcoming. QC 10/10.
  Cache `?v=20261216-veedpanels`.
- 2026-12-16 Studio export freeze fix (v2.7.1): 5:38 clip export
  froze page at 0% (synchronous main-thread exec). Stream-copy
  fast path, chunked piece rendering with real progress + cancel
  between pieces, ultrafast preset + warning over 2 min, FS
  cleanup. QC 10/10. Cache `?v=20261216-exportfix`.
- 2026-12-16 Studio professional screens (v2.7.0): every screen
  professional UI with useful data; real data first, mock content
  always labelled Upcoming/শীঘ্রই (dashboard stats/continue/
  upcoming/activity, publish platform cards, analytics chart,
  calendar legend/upcoming, account profile + plan mock, export
  quality cards, editor duration badges). QC 10/10.
  Cache `?v=20261216-studiopro`.
- 2026-12-16 Studio screens separate pages (v2.6.0): /studio/ editor,
  /studio/dashboard|publish|analytics|calendar|account|export/ own
  folder pages + sitemap; pushState switching, direct load/bookmark/
  back-forward; pill + rail are real links. QC 10/10.
  Cache `?v=20261216-studioroutes`.
- 2026-12-16 Studio full workspace screens (v2.5.0): dashboard/
  analytics/calendar/account/publish/export are full screens below
  the topbar, not popup modals; pill + rail switch exclusively;
  back-to-editor buttons. QC 10/10. Cache `?v=20261216-fullscreens`.
- 2026-12-16 Studio overlay clipping fix (v2.4.1): dashboard/
  publish/export now fixed centred modals below the 62px topbar
  with dim backdrop, internal scroll, sticky title+Close header;
  analytics/calendar/account screens same treatment; mobile
  full-height modal. QC 10/10. Cache `?v=20261216-overlayfix`.
- 2026-12-16 Studio VEED-style editor layout (v2.4.0): 62px topbar
  with centre Dashboard/Edit/Publish segmented pill, 64px icon
  rail, 380px panel, canvas + floating toolbar pill, timeline
  under canvas column only, contextual properties slide-over,
  flat light system + matched dark, mobile stacked. IDs/logic
  kept. QC 10/10. Cache `?v=20261216-veedui`.
- 2026-12-16 Studio UI professional polish (v2.3.3): dashboard
  compact panel, cards 4/row, denser refined editor chrome to
  concept images, CSS-only, IDs/functionality kept. QC 10/10.
  Cache `?v=20261216-veedui`.
- 2026-12-16 First-load flash fixed (v2.3.2): inline critical
  CSS + branded boot skeleton in all 56 shells covers header/
  footer/empty-main until first render; static footer badge no
  longer stale v1.4.0; SW cache `clipforge-shell-v2.3.2`
  (network-first). QC 10/10. Cache `?v=20261216-bootfix`.
- 2026-12-16 Account live — Firebase wired (v2.3.1): project
  `clipforge-f71da` (Spark/free), Google + Email/Password auth,
  `clipforge-ais.pages.dev` authorized, Firestore `asia-south1`
  + owner-only rules published, public web config set in
  `CLIPFORGE_FIREBASE_CONFIG`; Privacy section 8 + Cookie
  section 5 cover the account (bn/en/hi, English fallback in
  es/pt/fr/de/ar/id/ur), policy date 16 Dec 2026.
  QC 10/10 gate. Cache `?v=20261216-firebase`.
- 2026-12-16 ClipForge Studio Phase 4 (v2.3.0): optional
  Firebase account (Google + email/password, Spark/free only) +
  cloud projects (project JSON only, media never uploaded,
  re-link by filename), profile name, favourite/recent tools
  sync, dashboard cloud list when signed in; honest
  "setup pending" until owner pastes `CLIPFORGE_FIREBASE_CONFIG`
  (steps in README; `firestore.rules` owner-only). PWA install:
  manifest + icons + network-first shell service worker.
  QC 10/10 gate. Cache `?v=20261216-studio4`.
- 2026-12-16 ClipForge Studio Phase 3 (v2.2.0): channel analytics
  (real YouTube stats/recent uploads via existing GIS flow),
  publish calendar (real YouTube publishAt schedule, other
  platforms plan-only, session + project JSON), keyframe-lite
  zoom/slide/fade on clips+text in preview and export, preview
  transition crossfade, honest FB/IG/TikTok review requirements.
  QC 10/10 gate. Cache `?v=20261216-studio3`.
- 2026-12-16 Cloudflare Pages ready (v2.1.1): Pages Function twin
  of the Archive.org proxy (`functions/api/fetch.js`, same strict
  allowlist), `_headers` mirroring vercel.json, README deploy
  section; Vercel untouched, both hosts deploy from one push.
  Cache `?v=20261216-studio3`.
- 2026-12-15 ClipForge Studio Phase 2 (v2.1.0): transitions
  (fade/slide/zoom xfade), template gallery + brand kit (logo
  overlay, intro/outro), SRT caption track with style presets and
  burn-in, real WebAudio waveform + multi-frame filmstrip, full
  timeline sequence preview, project dashboard start screen.
  Standalone app, QC 10/10 gate. Cache `?v=20261215-studio2`.
- 2026-12-15 Studio UI v2 (v2.0.0): standalone full-screen editor
  matching concept images, no main header/footer on studio screen.
  Cache `?v=20261215-studioui2`.
- 2026-12-15 ClipForge Studio Phase 1 (v1.9.0): /studio/ timeline
  editor (media bin, trim/split/reorder, text, music, effects,
  undo/redo, project JSON), MP4 export + YouTube publish centre;
  Facebook/Instagram/TikTok marked review-needed. 45 live tools,
  sitemap 56 URLs. Cache `?v=20261215-studio19`.
- 2026-12-15 YouTube Uploader feature batch (v1.8.0):
  Archive.org search import, tool→YouTube handoff, first comment,
  duplicate warning, title score, auto chapters, thumbnail mock;
  Dropbox/OneDrive + end screens deferred honestly (registration /
  API limits). 45 live tools, sitemap 55 URLs.
  Cache `?v=20261215-studio2`.
- 2026-12-15 YouTube Uploader Archive.org import (v1.7.2):
  restricted `api/fetch.js` proxy (archive.org hosts only, 403
  otherwise) so Archive.org file links import despite no CORS;
  bandwidth counts to Vercel. 45 live tools, sitemap 55 URLs.
  Cache `?v=20261215-ytarchive`.
- 2026-12-15 YouTube Uploader OAuth scope fix (v1.7.1): Google
  rejects youtube.* + drive.file together (Error 400); Connect now
  requests YouTube scopes only, Drive import its own drive.file
  token on click. 45 live tools, sitemap 55 URLs. Cache
  `?v=20261215-ytscopes`.
- 2026-12-15 YouTube Uploader Drive + URL import (v1.7.0): Drive
  Picker (drive.file scope, re-consent on connect) + direct-URL
  import with progress/cancel and honest CORS/not-video errors;
  files download to browser first, then queue. 45 live tools,
  sitemap 55 URLs. Cache `?v=20261215-ytimport`.
- 2026-12-15 YouTube Uploader file-select fix (v1.6.2): live
  FileList was cleared before reading, so chosen videos never joined
  the queue; copy-then-clear fix + drop handler. 45 live tools,
  sitemap 55 URLs. Cache `?v=20261215-ytimport`.
- 2026-12-15 YouTube Uploader feedback fix (v1.6.1): upload banner
  above the button (starting/%/success/Google error reason + retry),
  validation no longer silently disables, queue error text + retry.
  45 live tools, sitemap 55 URLs. Cache `?v=20261215-ytfeedback`.
- 2026-12-15 YouTube Uploader studio (v1.6.0): thumbnail, schedule,
  playlists, SRT captions, chapters, bulk queue, metadata templates,
  title/tags helper, channel stats/recent/history, split bridge;
  scope +youtube.force-ssl (re-consent on connect). 45 live tools,
  sitemap 55 URLs. Cache `?v=20261215-ytfeedback`.
- 2026-12-15 YouTube Uploader (v1.5.0): direct browser-to-YouTube API
  upload tool at `/youtube-uploader/` (GIS token client + resumable
  upload, token in memory only); Testing-mode/private-lock/quota limits
  stated honestly. 45 live tools, sitemap 55 URLs.
  Cache `?v=20261215-ytuploader`.
- 2026-12-15 Updates page + app version (owner request): new `/updates/`
  page with a stylish vertical timeline of every major update (newest
  first, version-tagged) and an honest "coming soon" section (next tool
  batch, educational tools, own domain + Search Console, per-language
  URLs/hreflang, real AdSense, lazy-loaded language packs, more of the
  1,657 planned directory cards). Current version **v1.4.0**, defined once
  as `APP_VERSION` in `assets/app.js` and shown on the Updates hero and in
  the footer bottom bar. Linked from the footer Site column and the Tools
  mega-menu nav row. Headings/labels in all 10 languages; timeline entry
  text bn/en/hi with English fallback in the other seven (same pattern as
  tool SEO prose). Sitemap now 54 URLs. Cache `?v=20261215-updates`.
- **Versioning rule (from 2026-12-15):** every future update bumps
  `APP_VERSION` in `assets/app.js` (patch = fix/small tweak, minor = new
  tool/feature/design upgrade, major = big relaunch), adds a dated entry
  at the top of `UPD_TIMELINE` in the same file, and adds a dated entry to
  this README log — all in the same commit.

- 2026-12-16 Account Pro (v3.3.0): /studio/account/ studio-quality rebuild — profile hero with real counts, Google/email sign-in, cloud project cards, favourites/recent, settings (language/theme/aspect/quality saved to account + project JSON), connected YouTube channel status, honest Upcoming plan/storage, privacy note, danger-zone delete-all with confirm; QC 10/10.
- 2026-12-16 Publish centre v2 design (v3.2.0): /studio/publish/ rebuilt from owner design file — stat cards, connected channels, New publish card, platform settings tabs with phone previews, week strip + live queue; real YouTube publish kept, others honest Upcoming; QC 10/10.
- 2026-12-16 Publish centre ready (v3.1.0): embedded YouTube publish flow in /studio/publish/, FB/IG/TikTok/X variant prep saved in project, queue/recent/schedule; QC 10/10.
- 2026-12-16 Analytics real data + management (v3.0.0): YouTube Analytics API v2 real reports, monetary revenue scope, Manage tab (edit/delete-confirm/comments/playlists); QC 10/10.
