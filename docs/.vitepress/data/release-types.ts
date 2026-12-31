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
  readonly windowsDownloads: readonly {
    readonly label: string
    readonly detail: string
    readonly url: string
  }[]
  readonly linuxDownloads: readonly {
    readonly label: string
    readonly detail: string
    readonly url: string
  }[]
  readonly notes: readonly string[]
  readonly source: 'live' | 'fallback'
}

export interface ReleaseFeed {
  readonly stable: StableRelease
  readonly fetchedAt: string
}
