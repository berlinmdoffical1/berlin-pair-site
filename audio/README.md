# Background music

The site loads its background music from **`/audio/theme.mp3`** (same-origin,
served by Vercel as a static file).

- `theme.mp3` currently in this folder is a **placeholder** — a short
  synth-pad loop generated locally with ffmpeg, just so the music feature
  works end-to-end.
- To use the real track, simply **replace `theme.mp3`** with the wanted
  song/audio file (keep the exact same filename). No code changes needed.
- Playback starts on the visitor's first tap/click on the page (browsers
  block audible autoplay) and can be paused/resumed with the round MUSIC
  button fixed at the bottom-right of the page.
