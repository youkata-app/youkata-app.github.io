<script setup lang="ts">
import { data as feed } from '../../data/releases.data'
import { FALLBACK_RELEASE_FEED } from '../../data/releases.fallback'

const version = feed?.stable?.version ?? FALLBACK_RELEASE_FEED.stable.version
const date = feed?.stable?.date ?? FALLBACK_RELEASE_FEED.stable.date
</script>

<template>
  <div class="yk-latest-badge">
    <span class="dot" aria-hidden="true" />
    <span>Latest stable: <strong>v{{ version }}</strong> ({{ date }})</span>
    <span class="sep">·</span>
    <span>Android 5.1+ &amp; Windows x64</span>
  </div>
</template>

<style scoped>
.yk-latest-badge {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
  background: var(--yk-surface);
  border: 1px solid var(--vp-c-border);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
}

.sep {
  opacity: 0.5;
}
</style>
