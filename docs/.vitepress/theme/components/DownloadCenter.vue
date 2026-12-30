<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { data as initialFeed } from '../../data/releases.data'
import type { BetaAsset, ReleaseFeed } from '../../data/release-types'
import { FALLBACK_RELEASE_FEED } from '../../data/releases.fallback'

const feed = ref<ReleaseFeed>(initialFeed ?? FALLBACK_RELEASE_FEED)
const refreshing = ref(false)
const activeMirrorIndex = ref(0)

const ALLOWED_HOSTS = new Set(['github.com', 'gitlab.com', 'git.jitendhull.qzz.io'])

function isSafeUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false
  try {
    const parsed = new URL(raw)
    return parsed.protocol === 'https:' && ALLOWED_HOSTS.has(parsed.hostname)
  } catch {
    return false
  }
}

function classifyHost(url: string): 'GitHub' | 'GitLab' | 'Forgejo' {
  const host = new URL(url).hostname
  if (host.includes('gitlab')) return 'GitLab'
  if (host.includes('jitendhull.qzz.io')) return 'Forgejo'
  return 'GitHub'
}

const activeAndroidMirror = computed(
  () => feed.value.stable.androidMirrors[activeMirrorIndex.value] ?? feed.value.stable.androidMirrors[0],
)

const betaGroups = computed(() => {
  const assets = feed.value.beta?.assets ?? []
  const byPlatform = (platform: BetaAsset['platform']) => assets.filter((a) => a.platform === platform)
  return [
    { id: 'android', title: 'Android TV & Mobile', assets: byPlatform('android') },
    { id: 'win-x64', title: 'Windows x64', assets: byPlatform('win-x64') },
    { id: 'win-arm64', title: 'Windows ARM64', assets: byPlatform('win-arm64') },
  ].filter((group) => group.assets.length > 0)
})

async function refreshLive() {
  refreshing.value = true
  try {
    const res = await fetch('https://raw.githubusercontent.com/demisenode/rc-store/main/server.json', {
      cache: 'no-store',
    })
    if (res.ok) {
      const json = (await res.json()) as Record<string, unknown>
      if (typeof json.appver === 'string') {
        const rawUrls = Array.isArray(json.appurls) ? json.appurls : [json.appurl]
        const mirrors = rawUrls
          .filter(isSafeUrl)
          .map((url) => ({
            label: classifyHost(url),
            host: classifyHost(url),
            url,
            size: typeof json.appsize === 'string' ? json.appsize : feed.value.stable.androidSize,
          }))
          .sort((a, b) => {
            const order = { GitHub: 0, GitLab: 1, Forgejo: 2 }
            return order[a.host] - order[b.host]
          })

        const parsedNotes =
          typeof json.appnote === 'string'
            ? json.appnote
                .split('\n')
                .map((l) => l.replace(/^[-•*]\s*/, '').trim())
                .filter((l) => l.length > 0 && !/^what'?s new/i.test(l))
            : feed.value.stable.notes

        feed.value = {
          ...feed.value,
          stable: {
            ...feed.value.stable,
            version: json.appver,
            buildCode: typeof json.appnum === 'number' ? json.appnum : feed.value.stable.buildCode,
            androidSize: typeof json.appsize === 'string' ? json.appsize : feed.value.stable.androidSize,
            androidMirrors: mirrors.length > 0 ? mirrors : feed.value.stable.androidMirrors,
            windowsUrl: isSafeUrl(json.winurl) ? json.winurl : feed.value.stable.windowsUrl,
            notes: parsedNotes.length > 0 ? parsedNotes : feed.value.stable.notes,
            source: 'live',
          },
        }
      }
    }
  } catch {
    // Keep build-time or fallback snapshot silently
  } finally {
    refreshing.value = false
  }
}

onMounted(() => {
  refreshLive()
})
</script>

<template>
  <div class="yk-downloads">
    <!-- STABLE RELEASE CARD -->
    <section class="yk-card yk-card-stable" aria-labelledby="stable-heading">
      <div class="yk-card-head">
        <div>
          <span class="yk-pill yk-pill-stable">Stable · Recommended</span>
          <h2 id="stable-heading">Youkata v{{ feed.stable.version }}</h2>
        </div>
        <div class="yk-meta-chips">
          <span>Build {{ feed.stable.buildCode }}</span>
          <span>{{ feed.stable.date }}</span>
          <span>{{ feed.stable.minAndroid }}</span>
          <span class="yk-mono">{{ feed.stable.packageId }}</span>
        </div>
      </div>

      <div class="yk-primary-grid">
        <!-- Android APK -->
        <div class="yk-dl-box">
          <div class="yk-dl-title">
            <strong>Android TV, Google TV &amp; Mobile</strong>
            <span class="yk-size">{{ feed.stable.androidSize }} · Universal APK</span>
          </div>
          <a
            v-if="activeAndroidMirror"
            :href="activeAndroidMirror.url"
            class="yk-btn yk-btn-primary yk-btn-full"
            rel="noopener noreferrer"
          >
            Download APK ({{ activeAndroidMirror.host }})
          </a>
          <div class="yk-mirror-row" role="group" aria-label="Choose Android mirror">
            <span class="yk-mirror-label">Mirror:</span>
            <button
              v-for="(mirror, idx) in feed.stable.androidMirrors"
              :key="mirror.url"
              type="button"
              class="yk-mirror-btn"
              :class="{ active: idx === activeMirrorIndex }"
              @click="activeMirrorIndex = idx"
            >
              {{ mirror.host }}
            </button>
          </div>
        </div>

        <!-- Windows x64 Installer -->
        <div class="yk-dl-box">
          <div class="yk-dl-title">
            <strong>Windows Desktop (x64)</strong>
            <span class="yk-size">{{ feed.stable.windowsSize }} · Setup Installer</span>
          </div>
          <a
            :href="feed.stable.windowsUrl"
            class="yk-btn yk-btn-alt yk-btn-full"
            rel="noopener noreferrer"
          >
            Download for Windows (.exe)
          </a>
          <p class="yk-note">
            Hosted on GitHub Releases. Need ARM64 or Portable ZIP? See Beta builds below.
          </p>
        </div>
      </div>

      <div v-if="feed.stable.notes.length" class="yk-notes-box">
        <h3>What's new in v{{ feed.stable.version }}</h3>
        <ul>
          <li v-for="(line, i) in feed.stable.notes" :key="i">{{ line }}</li>
        </ul>
      </div>

      <div class="yk-card-foot">
        <span class="yk-source-status">
          {{ refreshing ? 'Checking latest release…' : feed.stable.source === 'live' ? 'Synced with rc-store release feed' : 'Showing verified snapshot' }}
        </span>
        <a href="/changelogs/">Full changelog →</a>
      </div>
    </section>

    <!-- BETA / DEVELOPER BUILDS -->
    <section v-if="feed.beta" class="yk-card yk-card-beta" aria-labelledby="beta-heading">
      <div class="yk-card-head">
        <div>
          <span class="yk-pill yk-pill-beta">Beta · Pre-release</span>
          <h2 id="beta-heading">{{ feed.beta.name }}</h2>
        </div>
        <div class="yk-meta-chips">
          <span>{{ feed.beta.date }}</span>
          <span class="yk-mono">{{ feed.beta.tag }}</span>
        </div>
      </div>

      <p class="yk-beta-warn">
        Testing builds include the newest fixes plus Windows ARM64 and Portable ZIP packages. Expect occasional rough edges compared to Stable.
      </p>

      <div class="yk-beta-grid">
        <div v-for="group in betaGroups" :key="group.id" class="yk-dl-box">
          <div class="yk-dl-title">
            <strong>{{ group.title }}</strong>
          </div>
          <div class="yk-beta-links">
            <a
              v-for="asset in group.assets"
              :key="asset.name"
              :href="asset.url"
              class="yk-btn yk-btn-alt yk-btn-sm"
              rel="noopener noreferrer"
            >
              <span>{{ asset.label }}</span>
              <span v-if="asset.size" class="yk-btn-meta">{{ asset.size }}</span>
            </a>
          </div>
        </div>
      </div>

      <div class="yk-card-foot">
        <span>Latest <code>youkata-*</code> build from developer-builds</span>
        <a :href="feed.beta.releaseUrl" target="_blank" rel="noopener noreferrer">View release on GitHub →</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.yk-downloads {
  display: grid;
  gap: 1.5rem;
  margin: 1.25rem 0 2rem;
}

.yk-card {
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid var(--vp-c-border);
  background: var(--yk-surface);
}

.yk-card-stable {
  border-color: var(--vp-c-brand-3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.14);
}

.yk-card-head {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  margin-bottom: 1.25rem;
}

.yk-card-head h2 {
  margin: 0.45rem 0 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1.55rem;
  line-height: 1.25;
}

.yk-pill {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
}

.yk-pill-stable {
  background: var(--yk-badge-stable-bg);
  color: var(--yk-badge-stable-text);
}

.yk-pill-beta {
  background: var(--yk-badge-beta-bg);
  color: var(--yk-badge-beta-text);
}

.yk-meta-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.yk-meta-chips span {
  font-size: 0.8rem;
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
  background: var(--yk-surface-muted);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.yk-mono {
  font-family: var(--vp-font-family-mono);
}

.yk-primary-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.yk-beta-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

@media (max-width: 820px) {
  .yk-primary-grid,
  .yk-beta-grid {
    grid-template-columns: 1fr;
  }
}

.yk-dl-box {
  border-radius: 12px;
  padding: 1rem;
  background: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-divider);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.yk-dl-title {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.yk-dl-title strong {
  color: var(--vp-c-text-1);
  font-size: 0.98rem;
}

.yk-size {
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

.yk-btn-full {
  width: 100%;
  border-radius: 10px;
  padding: 0.78rem 1rem;
}

.yk-btn-sm {
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  justify-content: space-between;
  width: 100%;
  font-size: 0.85rem;
}

.yk-btn-meta {
  font-weight: 500;
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
}

.yk-mirror-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}

.yk-mirror-label {
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
  margin-right: 0.15rem;
}

.yk-mirror-btn {
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.22rem 0.55rem;
  border-radius: 6px;
  cursor: pointer;
}

.yk-mirror-btn.active {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.yk-note {
  margin: 0 !important;
  font-size: 0.8rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.yk-beta-warn {
  margin: 0 0 1rem !important;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.yk-beta-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.yk-notes-box {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid var(--vp-c-divider);
}

.yk-notes-box h3 {
  margin: 0 0 0.5rem !important;
  font-size: 1rem;
}

.yk-notes-box ul {
  margin: 0 !important;
  padding-left: 1.2rem;
  font-size: 0.92rem;
  color: var(--vp-c-text-2);
}

.yk-card-foot {
  margin-top: 1.15rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--vp-c-divider);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.84rem;
  color: var(--vp-c-text-3);
}

.yk-card-foot a {
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.yk-card-foot a:hover {
  text-decoration: underline;
}
</style>
