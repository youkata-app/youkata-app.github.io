import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import DownloadCenter from './components/DownloadCenter.vue'
import MirrorLinks from './components/MirrorLinks.vue'
import LatestBadge from './components/LatestBadge.vue'
import ScreenshotFrame from './components/ScreenshotFrame.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DownloadCenter', DownloadCenter)
    app.component('MirrorLinks', MirrorLinks)
    app.component('LatestBadge', LatestBadge)
    app.component('ScreenshotFrame', ScreenshotFrame)
  },
} satisfies Theme
