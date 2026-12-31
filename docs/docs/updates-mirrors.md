---
title: Updates & Mirrors
description: How Youkata handles in-app updates, OTA JS bundle updates, and failover download mirrors.
---

# Updates & Mirrors

Youkata keeps updates simple and resilient using **three mirrored hosts** plus lightweight over-the-air UI updates.

<ScreenshotFrame
  src="/placeholders/screenshot-updates-settings.svg"
  alt="Settings and auto-updater placeholder"
  caption="Settings panel displaying theme options, subtitle style, and in-app update controls."
/>

## Always Use the Latest Release

Download the current official build directly from the [Download page](/download/) for both Android (`com.jaggudon.youkata`) and Windows (`x64 .exe`).

## Failover Download Mirrors

If one host is slow or blocked on your network, pick another mirror on the [Download page](/download/):

1. **GitHub** (`demisenode/rc-store`)
2. **GitLab** (`jitendhull/rc-store`)
3. **Forgejo** (`git.jitendhull.qzz.io/jitendhull/rc-store`)

> Windows `5.15.4-x64.exe` is currently hosted on GitHub Releases.

## Over-the-Air (OTA) & In-App Updates

- **In-app update check:** Youkata checks the public release feed (`server.json`) to notify you when a newer Android or Windows version is ready.
- **OTA UI bundle updates:** Small UI and compatibility fixes can roll out without forcing a full APK reinstall every time.
