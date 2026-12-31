---
layout: home
title: Home
titleTemplate: Youkata — Built for the big screen.

hero:
  name: Youkata
  text: Built for the big screen.
  tagline: Stream anime, movies, and TV with D-pad navigation, automatic tracking, soft subtitles, and local-first privacy on Android TV, Android, and Windows.
  image:
    src: /screenshots/home-tv.webp
    alt: Youkata Home screen on Android TV showing featured banner and poster shelves
  actions:
    - theme: brand
      text: Download Youkata
      link: /download/
    - theme: alt
      text: Get started
      link: /docs/getting-started

features:
  - title: Android TV & Desktop
    details: Purpose-built D-pad focus navigation, Google TV Play Next channels, plus Android mobile and Windows desktop builds.
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>'
    link: /docs/getting-started
    linkText: Install guides
  - title: Tracking & Sync
    details: Connect Trakt, AniList, and MyAnimeList to sync watchlists, Continue Watching, and playback progress across devices.
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 21v-5h5"/><path d="M21 3v5h-5"/></svg>'
    link: /docs/tracking
    linkText: Setup tracking
  - title: Smart Playback & Auto-Skip
    details: Auto-skip intros, outros, and filler episodes with adjustable playback speed (0.5x–3.0x) and screen fit modes.
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>'
    link: /docs/playback-subtitles
    linkText: Playback options
  - title: Advanced Subtitles
    details: Customize ASS/SSA and VTT soft-subtitle styling and auto-translate captions across 134 languages on supported titles.
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="14" y1="12" x2="18" y2="12"/><line x1="6" y1="16" x2="14" y2="16"/></svg>'
    link: /docs/playback-subtitles
    linkText: Subtitle guide
  - title: Discovery & Schedule
    details: Browse curated home shelves, recommendations, weekly airing schedules, and advanced filters by genre, year, and format.
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>'
    link: /docs/navigation
    linkText: Explore UI
  - title: Local-First Privacy
    details: No central user-data server. Watch history, watchlists, and tokens stay on your device with built-in ad and analytics blocking.
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    link: /privacy/
    linkText: Privacy policy
---

<div class="yk-home-band">
  <div class="yk-section-head">
    <LatestBadge />
    <h2 style="margin-top: 1rem;">Screenshots</h2>
    <p>Real captures across Android TV, Android phone, and Windows desktop — anime, movies, TV, tracking, and ASS karaoke playback.</p>
  </div>

  <div class="yk-gallery-grid">
    <ScreenshotFrame
      src="/screenshots/windows-movies-tv.webp"
      alt="Youkata Movies and TV mode on Windows desktop"
      caption="Windows desktop in Movies & TV mode with featured hero, Now Playing, and Resume shelves."
    />
    <ScreenshotFrame
      src="/screenshots/player-skip-intro.webp"
      alt="Youkata playback with dual ASS karaoke subtitles and Skip Intro button"
      caption="Styled ASS karaoke subtitles (romaji + English) with live Skip Intro detection."
    />
    <ScreenshotFrame
      src="/screenshots/tracking-trakt-mylist.webp"
      alt="Youkata Trakt Movies and Shows MyList sync"
      caption="Trakt sync showing Continue, Watchlist, and Watched shelves with progress bars."
    />
    <ScreenshotFrame
      src="/screenshots/show-details-tv.webp"
      alt="Youkata show details modal on Android TV"
      caption="Show details modal with rating, synopsis, episode selector, Play Episode, and Watchlist controls."
    />
    <ScreenshotFrame
      src="/screenshots/airing-schedule-tv.webp"
      alt="Youkata airing schedule on Android TV"
      caption="Daily Airing Schedule grid showing release times and crisp D-pad focus."
    />
    <ScreenshotFrame
      src="/screenshots/settings-subtitles-tv.webp"
      alt="Youkata subtitle and stream settings on Android TV"
      caption="Settings sidebar featuring Subtitle Language, Subtitle Style, ASS animation quality, and stream preferences."
    />
  </div>

  <div class="yk-cta-band">
    <div>
      <h2>Ready to install Youkata?</h2>
      <p>Grab the latest Android APK (3 mirrors) or Windows installer, or try the newest Beta builds.</p>
    </div>
    <div class="yk-cta-actions">
      <a href="/download/" class="yk-btn yk-btn-primary">Go to Downloads</a>
      <a href="/faq/" class="yk-btn yk-btn-alt">Read FAQ</a>
      <a href="https://discord.gg/hcpskm2aWm" target="_blank" rel="noopener noreferrer" class="yk-btn yk-btn-alt">Join Discord</a>
    </div>
  </div>
</div>
