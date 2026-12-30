<script setup lang="ts">
defineProps<{
  src: string
  alt: string
  caption: string
  portrait?: boolean
}>()
</script>

<template>
  <figure class="yk-shot" :class="{ portrait }">
    <img :src="src" :alt="alt" loading="lazy" decoding="async" />
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.yk-shot {
  margin: 0;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--vp-c-border);
  background: var(--yk-surface);
}

.yk-shot.portrait {
  max-width: 340px;
  margin-left: auto;
  margin-right: auto;
}

.yk-shot img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0 !important;
}

.yk-shot figcaption {
  padding: 0.65rem 0.9rem;
  font-size: 0.84rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
  border-top: 1px solid var(--vp-c-divider);
}
</style>
