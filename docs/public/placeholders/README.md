# Screenshots & Remaining Placeholders Checklist

Real Android TV screenshots live in `docs/public/screenshots/` (1280×720 WebP):

| File | Status | Used On |
| --- | --- | --- |
| `screenshots/home-tv.webp` | Live (TV capture) | Home hero, Getting Started |
| `screenshots/show-details-tv.webp` | Live (TV capture) | Home gallery |
| `screenshots/airing-schedule-tv.webp` | Live (TV capture) | Home gallery, Navigation |
| `screenshots/search-keyboard-tv.webp` | Live (TV capture) | Home gallery, Navigation |
| `screenshots/settings-subtitles-tv.webp` | Live (TV capture) | Home gallery, Playback & Subtitles |
| `screenshots/settings-playback-tv.webp` | Live (TV capture) | Playback & Subtitles |
| `screenshots/mylist-anilist-tv.webp` | Live (TV capture) | Home gallery, Tracking & Sync |

Remaining placeholder SVGs in `docs/public/placeholders/`:

| File | Dimensions | Used On | What to Capture |
| --- | --- | --- | --- |
| `screenshot-player-subtitles.svg` | 1280×720 | Playback & Subtitles | Active playback with ASS/VTT subtitles (TV `screencap` returns black for hardware video overlay — capture from desktop or demo scene) |
| `screenshot-tracking-trakt.svg` | 1280×720 | Tracking & Sync | Unlinked Integration / Trakt QR pairing screen (no personal username visible) |
| `screenshot-windows-desktop.svg` | 1280×720 | Getting Started | Youkata Windows desktop app window |
| `screenshot-mobile-ui.svg` | 720×1280 | Getting Started | Portrait Android phone/tablet view (details or episode list) |
| `screenshot-updates-settings.svg` | 1280×720 | Updates & Mirrors | Settings panel showing in-app update dialog |

> Tip: Export replacements as WebP (`-quality 84`) for fast loading across GitHub Pages, Cloudflare Pages, and Vercel.
