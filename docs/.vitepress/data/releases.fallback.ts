import type { ReleaseFeed } from './release-types'

/**
 * Verified snapshot captured from demisenode/rc-store server.json.
 * Used when network fetches fail during build or client refresh.
 */
export const FALLBACK_RELEASE_FEED: ReleaseFeed = {
  stable: {
    version: '5.15.4',
    buildCode: 5154,
    date: '2026-12-03',
    minAndroid: 'Android 5.1+ (API 22+)',
    packageId: 'com.jaggudon.youkata',
    androidSize: '6.8 MB',
    androidMirrors: [
      {
        label: 'GitHub',
        host: 'GitHub',
        url: 'https://github.com/demisenode/rc-store/releases/download/5.15.4/5.15.4.apk',
        size: '6.8 MB',
      },
      {
        label: 'GitLab',
        host: 'GitLab',
        url: 'https://gitlab.com/jitendhull/rc-store/-/releases/5.15.4/downloads/5.15.4.apk',
        size: '6.8 MB',
      },
      {
        label: 'Forgejo',
        host: 'Forgejo',
        url: 'https://git.jitendhull.qzz.io/jitendhull/rc-store/releases/download/5.15.4/5.15.4.apk',
        size: '6.8 MB',
      },
    ],
    windowsSize: '113.4 MB',
    windowsUrl: 'https://github.com/demisenode/rc-store/releases/download/5.15.4/5.15.4-x64.exe',
    notes: [
      'Auto Source Default: promoted Auto Source and Movies & TV to the main sidebar and set Auto Source as the default option.',
      'Subtitle Fixes: fixed variable font outline rendering, timeline scrub dialogue lookup, and multi-track subtitle selection.',
      'Android TV Stability: improved low-RAM memory usage with largeHeap and bounded buffers.',
      'Playback & Integrations: updated playback reliability, Trakt pairing notice, and TMDB / AniList / MyAnimeList progress bars.',
      'Windows Desktop: added automatic in-app update checking and installer support.',
    ],
    source: 'fallback',
  },
  fetchedAt: '2026-12-31',
}
