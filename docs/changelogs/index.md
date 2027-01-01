---
title: Changelogs
description: Latest release notes for Youkata.
---

# Changelogs

Release notes for the current official Youkata build.

## Youkata v1.0.1

*Released: January 1, 2027 · Android APK (7.5 MB), Windows (x64 / ARM64) & Linux (x64 / ARM64 .deb & .tar.gz)*

Small patch focusing on parental controls actually doing their job, smoother TV scrolling, and fewer AniList hiccups on cold start.

### What changed
- Parental controls now check Kitsu and MAL ratings (with session caching and popup prefetch) instead of relying on Jikan, which kept timing out on some networks. Also blocks `isAdult` titles and filters home rows for restricted profiles.
- Removed the remaining dead Jikan calls in Miruro and Anikoto popups so rating badges load properly again.
- Smoothed out up/down D-pad navigation on TV (`translate3d`, eased `#app_scroll` transition even in performance mode, and deferred section loads until the slide finishes).
- Added AniList `429` retry handling, cache-first loading, request deduplication, and queue spacing so home rows stop coming up blank on a fresh launch.
- Fixed subtitle language matching (exact code wins over partial, so `ara` won't match Marathi), cleaned up leftover HTML tags, and capped simultaneous cues.
- Fixed content rating label parsing (`18+`, `TV-MA`, `No Limitation`) and MAL NSFW flag handling.
- Fixed playback issues across Anikoto, Cinezo, Movy, and Movies, and fixed Windows config/import-export writes on exit.
- Added a `Support on Ko-Fi` QR button in Settings > About.

[Download v1.0.1](/download/)

---

## Youkata v1.0.0

*Released: December 31, 2026 · Android APK (7.5 MB), Windows (x64 / ARM64) & Linux (x64 / ARM64 .deb & .tar.gz)*

::: info Beta testers
Youkata v1.0.0 is signed with the new dedicated Youkata release keystore. Uninstall any older debug-signed Youkata beta build once before installing v1.0.0.
:::

### Highlights
- **First Stable Release:** Dedicated `com.jaggudon.youkata` package signed with a permanent RSA-4096 release keystore (coexists alongside legacy AnimeTV).
- **First-Run Setup (OOBE):** Guided layout selection, genre picks, and optional source preferences.
- **Cinema Home Dashboard:** Multi-rail mixed anime, movies, and TV discovery with wrap scrolling and Browse menus.
- **Sources & Priority Hub:** Reorder and toggle Auto Source providers and per-source server priorities with live health status badges.
- **Styled ASS/SSA Subtitles:** RAM-based quality tiers, adaptive throttling, positioning, stacking, and karaoke layout improvements.
- **Movies & TV Upgrades:** Expanded source support, preferred audio selection on startup, accurate subtitle/audio status pills, and improved 2D D-pad navigation.
- **Resilient Updates:** Multi-host update failover across GitLab, GitHub, and Forgejo `rc-store` mirrors.
- **Security & Reliability:** Release-mode SSL error cancellation, neutralized remote code loading, removed shell logcat execution, and API-key logcat redaction.

[Download v1.0.0](/download/)
