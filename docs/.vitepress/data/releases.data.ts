import type { BetaAsset, BetaRelease, MirrorAsset, ReleaseFeed, StableRelease } from './release-types'
import { FALLBACK_RELEASE_FEED } from './releases.fallback'

const SERVER_JSON_URL = 'https://raw.githubusercontent.com/demisenode/rc-store/main/server.json'
const DEV_RELEASES_URL = 'https://api.github.com/repos/demisenode/developer-builds/releases?per_page=10'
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

function formatBytesToMb(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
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
  const sizeLabel = typeof data.appsize === 'string' ? data.appsize : FALLBACK_RELEASE_FEED.stable.androidSize
  const mirrors: MirrorAsset[] = rawUrls
    .filter(isSafeDownloadUrl)
    .map((url) => ({
      label: classifyHost(url),
      host: classifyHost(url),
      url,
      size: sizeLabel,
    }))

  // Prefer GitHub first for reliability alongside GitLab and Forgejo mirrors
  mirrors.sort((a, b) => {
    const order = { GitHub: 0, GitLab: 1, Forgejo: 2 }
    return order[a.host] - order[b.host]
  })

  const winUrl = isSafeDownloadUrl(data.winurl) ? data.winurl : FALLBACK_RELEASE_FEED.stable.windowsUrl

  return {
    version: data.appver,
    buildCode: typeof data.appnum === 'number' ? data.appnum : FALLBACK_RELEASE_FEED.stable.buildCode,
    date: parseUpdateDate(data.update),
    minAndroid: FALLBACK_RELEASE_FEED.stable.minAndroid,
    packageId: FALLBACK_RELEASE_FEED.stable.packageId,
    androidSize: sizeLabel,
    androidMirrors: mirrors.length > 0 ? mirrors : FALLBACK_RELEASE_FEED.stable.androidMirrors,
    windowsSize:
      data.appver === FALLBACK_RELEASE_FEED.stable.version ? FALLBACK_RELEASE_FEED.stable.windowsSize : 'x64 .exe',
    windowsUrl: winUrl,
    notes: parseNotes(data.appnote),
    source: 'live',
  }
}

function parseBetaAsset(raw: Record<string, unknown>): BetaAsset | null {
  const name = typeof raw.name === 'string' ? raw.name : ''
  const url = raw.browser_download_url
  if (!name || !isSafeDownloadUrl(url) || name === 'app.asar') return null
  const size = typeof raw.size === 'number' ? formatBytesToMb(raw.size) : ''

  if (name.endsWith('.apk')) {
    return { name, label: 'Android APK', platform: 'android', kind: 'apk', size, url }
  }
  if (name.includes('win-x64') && name.endsWith('.exe')) {
    return { name, label: 'Setup (.exe)', platform: 'win-x64', kind: 'setup', size, url }
  }
  if (name.includes('win-x64') && name.endsWith('.zip')) {
    return { name, label: 'Portable (.zip)', platform: 'win-x64', kind: 'portable', size, url }
  }
  if (name.includes('win-arm64') && name.endsWith('.exe')) {
    return { name, label: 'Setup (.exe)', platform: 'win-arm64', kind: 'setup', size, url }
  }
  if (name.includes('win-arm64') && name.endsWith('.zip')) {
    return { name, label: 'Portable (.zip)', platform: 'win-arm64', kind: 'portable', size, url }
  }
  return null
}

export async function fetchLatestBetaRelease(): Promise<BetaRelease | null> {
  const list = (await fetchJsonWithTimeout(DEV_RELEASES_URL)) as Array<Record<string, unknown>> | null
  if (!Array.isArray(list)) return FALLBACK_RELEASE_FEED.beta

  const youkataRelease = list.find(
    (entry) => typeof entry.tag_name === 'string' && entry.tag_name.startsWith('youkata-'),
  )
  if (!youkataRelease || typeof youkataRelease.tag_name !== 'string') {
    return FALLBACK_RELEASE_FEED.beta
  }

  const rawAssets = Array.isArray(youkataRelease.assets) ? youkataRelease.assets : []
  const assets = rawAssets
    .map((asset) => parseBetaAsset(asset as Record<string, unknown>))
    .filter((item): item is BetaAsset => item !== null)

  if (assets.length === 0) return FALLBACK_RELEASE_FEED.beta

  const publishedAt =
    typeof youkataRelease.published_at === 'string'
      ? youkataRelease.published_at.slice(0, 10)
      : FALLBACK_RELEASE_FEED.beta?.date ?? ''

  return {
    tag: youkataRelease.tag_name,
    name: typeof youkataRelease.name === 'string' ? youkataRelease.name : youkataRelease.tag_name,
    date: publishedAt,
    releaseUrl: isSafeDownloadUrl(youkataRelease.html_url)
      ? youkataRelease.html_url
      : `https://github.com/demisenode/developer-builds/releases/tag/${youkataRelease.tag_name}`,
    assets,
    source: 'live',
  }
}

export async function loadReleaseFeed(): Promise<ReleaseFeed> {
  const [stable, beta] = await Promise.all([fetchStableRelease(), fetchLatestBetaRelease()])
  return {
    stable,
    beta,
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
