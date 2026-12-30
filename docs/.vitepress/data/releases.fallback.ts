import type { ReleaseFeed } from './release-types'

/**
 * Verified snapshot captured from demisenode/rc-store server.json
 * and demisenode/developer-builds releases. Used when network fetches
 * fail or hit GitHub rate limits during build or client refresh.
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
  beta: {
    tag: 'youkata-v5.15.4-beta.20261228-ce634dae',
    name: 'Youkata v5.15.4 Beta (2026-12-28 · ce634dae)',
    date: '2026-12-28',
    releaseUrl:
      'https://github.com/demisenode/developer-builds/releases/tag/youkata-v5.15.4-beta.20261228-ce634dae',
    assets: [
      {
        name: 'Youkata-v5.15.4-beta.20261228-ce634dae-android.apk',
        label: 'Android APK',
        platform: 'android',
        kind: 'apk',
        size: '7.5 MB',
        url: 'https://github.com/demisenode/developer-builds/releases/download/youkata-v5.15.4-beta.20261228-ce634dae/Youkata-v5.15.4-beta.20261228-ce634dae-android.apk',
      },
      {
        name: 'Youkata-v5.15.4-beta.20261228-ce634dae-win-x64-setup.exe',
        label: 'Setup (.exe)',
        platform: 'win-x64',
        kind: 'setup',
        size: '114.2 MB',
        url: 'https://github.com/demisenode/developer-builds/releases/download/youkata-v5.15.4-beta.20261228-ce634dae/Youkata-v5.15.4-beta.20261228-ce634dae-win-x64-setup.exe',
      },
      {
        name: 'Youkata-v5.15.4-beta.20261228-ce634dae-win-x64-portable.zip',
        label: 'Portable (.zip)',
        platform: 'win-x64',
        kind: 'portable',
        size: '116.8 MB',
        url: 'https://github.com/demisenode/developer-builds/releases/download/youkata-v5.15.4-beta.20261228-ce634dae/Youkata-v5.15.4-beta.20261228-ce634dae-win-x64-portable.zip',
      },
      {
        name: 'Youkata-v5.15.4-beta.20261228-ce634dae-win-arm64-setup.exe',
        label: 'Setup (.exe)',
        platform: 'win-arm64',
        kind: 'setup',
        size: '115.7 MB',
        url: 'https://github.com/demisenode/developer-builds/releases/download/youkata-v5.15.4-beta.20261228-ce634dae/Youkata-v5.15.4-beta.20261228-ce634dae-win-arm64-setup.exe',
      },
      {
        name: 'Youkata-v5.15.4-beta.20261228-ce634dae-win-arm64-portable.zip',
        label: 'Portable (.zip)',
        platform: 'win-arm64',
        kind: 'portable',
        size: '118.5 MB',
        url: 'https://github.com/demisenode/developer-builds/releases/download/youkata-v5.15.4-beta.20261228-ce634dae/Youkata-v5.15.4-beta.20261228-ce634dae-win-arm64-portable.zip',
      },
    ],
    source: 'fallback',
  },
  fetchedAt: '2026-12-30',
}
