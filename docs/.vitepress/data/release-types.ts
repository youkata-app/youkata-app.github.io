export interface MirrorAsset {
  readonly label: string
  readonly host: 'GitLab' | 'GitHub' | 'Forgejo'
  readonly url: string
  readonly size?: string
}

export interface StableRelease {
  readonly version: string
  readonly buildCode: number
  readonly date: string
  readonly minAndroid: string
  readonly packageId: string
  readonly androidSize: string
  readonly androidMirrors: readonly MirrorAsset[]
  readonly windowsSize: string
  readonly windowsUrl: string
  readonly notes: readonly string[]
  readonly source: 'live' | 'fallback'
}

export interface BetaAsset {
  readonly name: string
  readonly label: string
  readonly platform: 'android' | 'win-x64' | 'win-arm64'
  readonly kind: 'apk' | 'setup' | 'portable'
  readonly size: string
  readonly url: string
}

export interface BetaRelease {
  readonly tag: string
  readonly name: string
  readonly date: string
  readonly releaseUrl: string
  readonly assets: readonly BetaAsset[]
  readonly source: 'live' | 'fallback'
}

export interface ReleaseFeed {
  readonly stable: StableRelease
  readonly beta: BetaRelease | null
  readonly fetchedAt: string
}
