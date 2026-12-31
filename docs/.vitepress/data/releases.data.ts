import type { MirrorAsset, ReleaseFeed, StableRelease } from './release-types'
import { FALLBACK_RELEASE_FEED } from './releases.fallback'

const SERVER_JSON_URL = 'https://raw.githubusercontent.com/youkata-app/rc-store/main/youkata-server.json'
const ALLOWED_HOSTS = new Set(['github.com', 'gitlab.com', 'git.jitendhull.qzz.io'])

function isSafeDownloadUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false
  try {
    const parsed = new URL(raw)
    return parsed.protocol === 'https:' && ALLOWED_HOSTS.has(parsed.hostname)
  } catch {
    return false
  }
}

function classifyHost(url: string): 'GitLab' | 'GitHub' | 'Forgejo' {
  const host = new URL(url).hostname
  if (host.includes('gitlab')) return 'GitLab'
  if (host.includes('jitendhull.qzz.io')) return 'Forgejo'
  return 'GitHub'
}

function parseNotes(raw: unknown): readonly string[] {
  if (typeof raw !== 'string' || !raw.trim()) return FALLBACK_RELEASE_FEED.stable.notes
  return raw
    .split('\n')
    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
    .filter((line) => line.length > 0 && !/^what'?s new/i.test(line))
}

function parseUpdateDate(updateTag: unknown): string {
  if (typeof updateTag !== 'string') return FALLBACK_RELEASE_FEED.stable.date
  const match = updateTag.match(/(\d{2})(\d{2})(\d{2})$/)
  if (!match) return FALLBACK_RELEASE_FEED.stable.date
  return `20${match[1]}-${match[2]}-${match[3]}`
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 5000): Promise<unknown> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'youkata-website-build' },
    })
    if (!response.ok) return null
    return await response.json()
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

export async function fetchStableRelease(): Promise<StableRelease> {
  const data = (await fetchJsonWithTimeout(SERVER_JSON_URL)) as Record<string, unknown> | null
  if (!data || typeof data.appver !== 'string') return FALLBACK_RELEASE_FEED.stable

  const rawUrls = Array.isArray(data.appurls) ? data.appurls : [data.appurl]
  const sizeLabel =
    typeof data.appsize === 'string' ? data.appsize : FALLBACK_RELEASE_FEED.stable.androidSize
  const mirrors: MirrorAsset[] = rawUrls
    .filter(isSafeDownloadUrl)
    .map((url) => ({
      label: classifyHost(url),
      host: classifyHost(url),
      url,
      size: sizeLabel,
    }))

  mirrors.sort((a, b) => {
    const order = { GitHub: 0, GitLab: 1, Forgejo: 2 }
    return order[a.host] - order[b.host]
  })

  const winUrl = isSafeDownloadUrl(data.winurl)
    ? data.winurl
    : FALLBACK_RELEASE_FEED.stable.windowsUrl

  const baseReleaseUrl = `https://github.com/youkata-app/rc-store/releases/download/youkata-${data.appver}`
  const windowsDownloads =
    data.appver === FALLBACK_RELEASE_FEED.stable.version
      ? FALLBACK_RELEASE_FEED.stable.windowsDownloads
      : [
          { label: 'x64 Installer (.exe)', detail: 'Setup', url: winUrl },
          {
            label: 'x64 Portable (.zip)',
            detail: 'Portable',
            url: `${baseReleaseUrl}/Youkata-win32-x64-portable.zip`,
          },
          {
            label: 'ARM64 Installer (.exe)',
            detail: 'Setup',
            url: `${baseReleaseUrl}/youkata-${data.appver}-setup-arm64.exe`,
          },
          {
            label: 'ARM64 Portable (.zip)',
            detail: 'Portable',
            url: `${baseReleaseUrl}/Youkata-win32-arm64-portable.zip`,
          },
        ]

  const linuxDownloads =
    data.appver === FALLBACK_RELEASE_FEED.stable.version
      ? FALLBACK_RELEASE_FEED.stable.linuxDownloads
      : [
          {
            label: 'x64 (.deb)',
            detail: 'Debian/Ubuntu',
            url: `${baseReleaseUrl}/youkata_${data.appver}_amd64.deb`,
          },
          {
            label: 'x64 Portable (.tar.gz)',
            detail: 'Portable',
            url: `${baseReleaseUrl}/youkata-${data.appver}-linux-x64.tar.gz`,
          },
          {
            label: 'ARM64 (.deb)',
            detail: 'Debian/Ubuntu',
            url: `${baseReleaseUrl}/youkata_${data.appver}_arm64.deb`,
          },
          {
            label: 'ARM64 Portable (.tar.gz)',
            detail: 'Portable',
            url: `${baseReleaseUrl}/youkata-${data.appver}-linux-arm64.tar.gz`,
          },
        ]

  return {
    version: data.appver,
    buildCode:
      typeof data.appnum === 'number' ? data.appnum : FALLBACK_RELEASE_FEED.stable.buildCode,
    date: parseUpdateDate(data.update),
    minAndroid: FALLBACK_RELEASE_FEED.stable.minAndroid,
    packageId: FALLBACK_RELEASE_FEED.stable.packageId,
    androidSize: sizeLabel,
    androidMirrors: mirrors.length > 0 ? mirrors : FALLBACK_RELEASE_FEED.stable.androidMirrors,
    windowsSize:
      data.appver === FALLBACK_RELEASE_FEED.stable.version
        ? FALLBACK_RELEASE_FEED.stable.windowsSize
        : 'x64 .exe',
    windowsUrl: winUrl,
    windowsDownloads,
    linuxDownloads,
    notes: parseNotes(data.appnote),
    source: 'live',
  }
}

export async function loadReleaseFeed(): Promise<ReleaseFeed> {
  const stable = await fetchStableRelease()
  return {
    stable,
    fetchedAt: new Date().toISOString().slice(0, 10),
  }
}

declare const data: ReleaseFeed
export { data }

export default {
  async load(): Promise<ReleaseFeed> {
    return loadReleaseFeed()
  },
}
