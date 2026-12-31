<template>
  <div class="yk-mirror-grid">
    <a href="https://github.com/youkata-app/rc-store/releases/tag/youkata-1.0.0" target="_blank" rel="noopener noreferrer" class="yk-mirror-card">
      <strong>GitHub · Latest Release</strong>
      <span>youkata-app/rc-store</span>
      <p>Android APK plus Windows x64 and ARM64 installers &amp; portable zips.</p>
    </a>
    <a href="https://gitlab.com/jitendhull/rc-store/-/releases" target="_blank" rel="noopener noreferrer" class="yk-mirror-card">
      <strong>GitLab · Mirror</strong>
      <span>jitendhull/rc-store</span>
      <p>Primary Android APK mirror and update feed.</p>
    </a>
    <a href="https://git.jitendhull.qzz.io/jitendhull/rc-store/releases" target="_blank" rel="noopener noreferrer" class="yk-mirror-card">
      <strong>Forgejo · Backup Mirror</strong>
      <span>git.jitendhull.qzz.io</span>
      <p>Failover Android APK mirror if other hosts are unreachable.</p>
    </a>
    <a href="https://youkata.netlify.app" target="_blank" rel="noopener noreferrer" class="yk-mirror-card">
      <strong>Verify Official Domains</strong>
      <span>youkata.netlify.app</span>
      <p>Check any link to confirm it belongs to Youkata.</p>
    </a>
    <a href="https://github.com/youkata-app" target="_blank" rel="noopener noreferrer" class="yk-mirror-card">
      <strong>GitHub Organization</strong>
      <span>github.com/youkata-app</span>
      <p>Website source and organization profile.</p>
    </a>
    <a href="https://discord.gg/hcpskm2aWm" target="_blank" rel="noopener noreferrer" class="yk-mirror-card">
      <strong>Discord Community</strong>
      <span>discord.gg/hcpskm2aWm</span>
      <p>Bug reports, device testing feedback, and support.</p>
    </a>
  </div>
</template>

<style scoped>
.yk-mirror-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.9rem;
  margin: 1rem 0 1.5rem;
}

@media (max-width: 820px) {
  .yk-mirror-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .yk-mirror-grid {
    grid-template-columns: 1fr;
  }
}

.yk-mirror-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem;
  border-radius: 12px;
  background: var(--yk-surface);
  border: 1px solid var(--vp-c-border);
  text-decoration: none !important;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.yk-mirror-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.yk-mirror-card strong {
  color: var(--vp-c-text-1);
  font-size: 0.95rem;
}

.yk-mirror-card span {
  font-family: var(--vp-font-family-mono);
  font-size: 0.76rem;
  color: var(--vp-c-brand-1);
}

.yk-mirror-card p {
  margin: 0.25rem 0 0 !important;
  font-size: 0.84rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}
</style>
