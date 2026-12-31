import type { ReleaseFeed } from './release-types'

/**
 * Verified snapshot captured from youkata-app/rc-store youkata-server.json.
 * Used when network fetches fail during build or client refresh.
 */
export const FALLBACK_RELEASE_FEED: ReleaseFeed = {
  stable: {
    version: '1.0.0',
    buildCode: 1000,
    date: '2026-12-31',
    minAndroid: 'Android 5.1+ (API 22+)',
    packageId: 'com.jaggudon.youkata',
    androidSize: '7.5 MB',
    androidMirrors: [
      {
        label: 'GitHub',
        host: 'GitHub',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.0/youkata-1.0.0-release.apk',
        size: '7.5 MB',
      },
      {
        label: 'GitLab',
        host: 'GitLab',
        url: 'https://gitlab.com/jitendhull/rc-store/-/releases/youkata-1.0.0/downloads/youkata-1.0.0-release.apk',
        size: '7.5 MB',
      },
      {
        label: 'Forgejo',
        host: 'Forgejo',
        url: 'https://git.jitendhull.qzz.io/jitendhull/rc-store/releases/download/youkata-1.0.0/youkata-1.0.0-release.apk',
        size: '7.5 MB',
      },
    ],
    windowsSize: '114.3 MB',
    windowsUrl: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.0/youkata-1.0.0-setup.exe',
    windowsDownloads: [
      {
        label: 'x64 Installer (.exe)',
        detail: '114.3 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.0/youkata-1.0.0-setup.exe',
      },
      {
        label: 'x64 Portable (.zip)',
        detail: '116.9 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.0/Youkata-win32-x64-portable.zip',
      },
      {
        label: 'ARM64 Installer (.exe)',
        detail: '115.7 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.0/youkata-1.0.0-setup-arm64.exe',
      },
      {
        label: 'ARM64 Portable (.zip)',
        detail: '118.5 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.0/Youkata-win32-arm64-portable.zip',
      },
    ],
    linuxDownloads: [
      {
        label: 'x64 (.deb)',
        detail: '87 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.0/youkata_1.0.0_amd64.deb',
      },
      {
        label: 'x64 Portable (.tar.gz)',
        detail: '113 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.0/youkata-1.0.0-linux-x64.tar.gz',
      },
      {
        label: 'ARM64 (.deb)',
        detail: '86 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.0/youkata_1.0.0_arm64.deb',
      },
      {
        label: 'ARM64 Portable (.tar.gz)',
        detail: '113 MB',
        url: 'https://github.com/youkata-app/rc-store/releases/download/youkata-1.0.0/youkata-1.0.0-linux-arm64.tar.gz',
      },
    ],
    notes: [
      'First stable public release of Youkata (com.jaggudon.youkata), signed with a dedicated release keystore.',
      'First-run setup experience (OOBE) with dashboard layout selection, genres, and source preferences.',
      'Cinema Home dashboard with multi-rail mixed anime, movies, and TV discovery plus Browse menus.',
      'Sources & Priority hub to reorder and toggle Auto Source providers and per-source server priorities with live health checks.',
      'Styled ASS/SSA subtitle overlay with RAM-based quality tiers, positioning, stacking, and karaoke improvements.',
      'Movies & TV expanded source support, preferred audio selection on startup, and improved 2D D-pad navigation.',
      'Multi-host update failover across GitLab, GitHub, and Forgejo rc-store mirrors.',
    ],
    source: 'fallback',
  },
  fetchedAt: '2026-12-31',
}
