import type { ReleaseFeed } from './release-types'

/**
 * Verified snapshot captured from youkata-app/rc-store youkata-server.json.
 * Used when network fetches fail during build or client refresh.
 */
export const FALLBACK_RELEASE_FEED: ReleaseFeed = {
  stable: {
    version: '1.0.1',
    buildCode: 1001,
    date: '2027-01-01',
    minAndroid: 'Android 5.1+ (API 22+)',
    packageId: 'com.jaggudon.youkata',
    androidSize: '7.5 MB',
    androidMirrors: [
      {
        label: 'GitHub',
        host: 'GitHub',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.1/youkata-1.0.1-release.apk',
        size: '7.5 MB',
      },
      {
        label: 'GitLab',
        host: 'GitLab',
        url: 'https://gitlab.com/jitendhull/rc-store/-/releases/youkata-1.0.1/downloads/youkata-1.0.1-release.apk',
        size: '7.5 MB',
      },
      {
        label: 'Forgejo',
        host: 'Forgejo',
        url: 'https://git.jitendhull.qzz.io/jitendhull/rc-store/releases/download/youkata-1.0.1/youkata-1.0.1-release.apk',
        size: '7.5 MB',
      },
    ],
    windowsSize: '107.3 MB',
    windowsUrl: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.1/youkata-1.0.1-setup.exe',
    windowsDownloads: [
      {
        label: 'x64 Installer (.exe)',
        detail: '107.3 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.1/youkata-1.0.1-setup.exe',
      },
      {
        label: 'x64 Portable (.zip)',
        detail: '111.2 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.1/Youkata-win32-x64-portable.zip',
      },
      {
        label: 'ARM64 Installer (.exe)',
        detail: '109.6 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.1/youkata-1.0.1-setup-arm64.exe',
      },
      {
        label: 'ARM64 Portable (.zip)',
        detail: '112.8 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.1/Youkata-win32-arm64-portable.zip',
      },
    ],
    linuxDownloads: [
      {
        label: 'x64 (.deb)',
        detail: '105.7 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.1/youkata_1.0.1_amd64.deb',
      },
      {
        label: 'x64 Portable (.tar.gz)',
        detail: '106.2 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.1/youkata-1.0.1-linux-x64.tar.gz',
      },
      {
        label: 'ARM64 (.deb)',
        detail: '106.1 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.1/youkata_1.0.1_arm64.deb',
      },
      {
        label: 'ARM64 Portable (.tar.gz)',
        detail: '106.5 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.1/youkata-1.0.1-linux-arm64.tar.gz',
      },
    ],
    notes: [
      'Parental controls now check Kitsu and MAL ratings (with session caching and popup prefetch) instead of relying on Jikan, blocking isAdult titles and filtering home rows for restricted profiles.',
      'Removed remaining dead Jikan calls in Miruro and Anikoto popups so rating badges load properly.',
      'Smoothed up/down D-pad navigation on TV with translate3d, eased scroll transitions even in performance mode, and deferred section loads until the slide finishes.',
      'Added AniList 429 retry handling, cache-first loading, request deduplication, and queue spacing so home rows do not come up blank on fresh launch.',
      'Fixed subtitle language matching (exact code wins over partial), cleaned up leftover HTML tags, and capped simultaneous cues.',
      'Fixed content rating label parsing (18+, TV-MA, No Limitation) and MAL NSFW flag handling.',
      'Fixed playback issues across Anikoto, Cinezo, Movy, and Movies, plus Windows config/import-export writes on exit.',
      'Added a Support on Ko-Fi QR button in Settings > About.',
    ],
    source: 'fallback',
  },
  fetchedAt: '2027-01-01',
}
