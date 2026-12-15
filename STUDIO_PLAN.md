# ClipForge Studio — Professional Edit-to-Publish Plan

Owner vision (2026-12-15): one professional studio where a creator controls everything —
import → edit → design → caption → schedule → publish to social media → analytics.
Browser-first, free where possible, honest limits labelled.

## 1. Studio layout (single workspace, no page hopping)
- Top bar: project name, undo/redo, save status, Export, Publish button
- Left rail: Media / Text / Audio / Effects / Captions / Templates / Brand kit
- Centre: preview player (16:9 / 9:16 / 1:1 switch), safe-area guides
- Right panel: properties of selected clip/text (position, size, colour, timing)
- Bottom: multi-track timeline (video, overlay/text, audio, captions), zoom, split, trim, drag
- Keyboard shortcuts, dark professional theme, mobile simplified mode

## 2. Import (all sources in one media bin)
- Device files (drag-drop), Google Drive picker (done), Archive.org search/import (done),
  direct URL (done), ClipForge tool results, screen/webcam recording
- Media bin with thumbnails, duration, search, folders per project

## 3. Edit (timeline engine, FFmpeg WASM render)
- Trim/split/merge/reorder clips, speed, volume, fade, filters, rotate/crop/resize
- Text overlays + watermark (Bengali/Hindi fonts), stickers/shapes, intro/outro templates
- Background blur 9:16, replace/add music, voiceover record, noise basics
- Transitions (fade/slide/zoom), keyframe-lite for text position/scale
- Preview is proxy/light; final render full quality with progress + cancel

## 4. Captions & metadata
- SRT import/edit on timeline, burn-in or sidecar, style presets
- Auto-chapters from silence (done), title score + tags helper (done)
- Thumbnail maker inside studio + desktop/mobile mock (done)

## 5. Publish centre (one screen, every platform)
- YouTube: full studio already live (upload, thumbnail, schedule, playlist, captions,
  first comment, bulk queue, stats) — becomes the first publish target
- Facebook Page / Instagram: Meta Graph API — needs Meta app + app review for
  publish permissions; plan: apply, test with own page first
- TikTok: Content Posting API — needs app audit; unaudited = private only
- X / others: later, by demand
- Per-platform caption/title/hashtag variants, schedule calendar, queue with status
- Honest status per platform: Connected / Needs review / Coming soon

## 6. Projects & brand
- Project save/load as JSON file export/import first (no server, cookie-policy safe);
  account + cloud projects later (Firebase free tier) only with owner approval
- Brand kit: logo, colours, fonts, intro/outro, default description/tags templates
- Templates gallery: Shorts/Reels, class lecture, story episode, product promo

## 7. Analytics
- YouTube channel stats + recent uploads (done); per-video views after publish
- Cross-platform summary once Meta/TikTok connected

## 8. Build phases
- Phase 1 (core studio): workspace layout, media bin, timeline trim/split/reorder,
  text overlay, audio track, export MP4, publish to YouTube from studio. 
- Phase 2 (polish): transitions, templates, brand kit, captions track, project JSON.
- Phase 3 (publish expansion): Facebook/Instagram app review, TikTok audit, calendar.
- Phase 4 (account/cloud): login, cloud projects, team/share links — only if needed.

## 9. Honest constraints
- Browser render: long/heavy projects slower than desktop editors; proxy preview helps.
- Meta/TikTok publish permissions need platform review — weeks possible, not in our control.
- No fake buttons: unavailable platform shows exact reason + what is needed.
- Free-first: FFmpeg WASM + browser APIs; any paid API only with owner approval.
