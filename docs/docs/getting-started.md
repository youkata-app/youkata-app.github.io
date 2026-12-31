---
title: Getting Started
description: How to install and set up Youkata on Android TV, Google TV, Fire TV, Android phones/tablets, and Windows desktop.
---

# Getting Started

Youkata works on **Android TV / Google TV / Fire TV**, **Android phones & tablets** (Android 5.1 / API 22 or newer), and **Windows desktop**.

## Android TV, Google TV, and Fire TV

1. Download the latest **Android APK** from the [Download page](/download/).
   - If using **Downloader** on TV, paste the direct GitHub or GitLab APK link.
   - Or transfer the APK from a phone/PC using **Send Files to TV** or ADB (`adb install -r youkata.apk`).
2. Allow **Install unknown apps** for the app opening the APK (Downloader, File Manager, etc.).
3. Open the APK and confirm installation.
4. Launch **Youkata** from your TV app row.

<ScreenshotFrame
  src="/screenshots/home-tv.webp"
  alt="Youkata Home screen on Android TV"
  caption="Youkata running on Android TV / Google TV with featured banner and Recently Released shelf."
/>

## Android Phone and Tablet

1. Download the **Android APK** from [Downloads](/download/).
2. Tap the downloaded APK and allow unknown-app installation if prompted.
3. Complete installation and open **Youkata**.

<ScreenshotFrame
  src="/screenshots/mobile-home.webp"
  alt="Youkata running on Android phone"
  caption="Youkata Home screen on Android phone showing featured banner, shelves, and bottom navigation pill."
  portrait
/>

::: note Mobile UI Limitations
Youkata is designed primarily for 10-foot TV screens and D-pad remotes. It runs well on phones and tablets, though a few layouts feel roomier in landscape or on larger screens.
:::

## Windows Desktop

- **Stable:** Download the **Windows x64 Setup (`.exe`)** from [Downloads](/download/).
- **Beta (ARM64 or Portable):** Grab the latest `win-x64` or `win-arm64` Setup (`.exe`) or Portable (`.zip`) under Beta Builds on [Downloads](/download/).

1. Run the installer (or extract the portable `.zip` into its own folder).
2. If Windows SmartScreen appears, click **More info → Run anyway** (only for official downloads from links on this site).
3. Launch **Youkata**.

<ScreenshotFrame
  src="/screenshots/windows-anime.webp"
  alt="Youkata Anime Home screen on Windows desktop"
  caption="Youkata desktop in Anime (Auto Source) mode with featured banner and Recently Released shelf."
/>

<ScreenshotFrame
  src="/screenshots/windows-movies-tv.webp"
  alt="Youkata Movies and TV mode on Windows desktop"
  caption="Youkata desktop in Movies & TV mode with Now Playing and Resume shelves."
/>

## Moving from AnimeTV to Youkata

Youkata is the successor app to AnimeTV and uses its own package ID (`com.jaggudon.youkata`):

- **Side-by-side install:** Both apps can stay installed on the same TV or phone without overwriting each other.
- **Watch data:** Local watchlists, history, and settings do **not** transfer automatically from AnimeTV.
- **Fastest way to restore lists:** Sign in to **Trakt**, **AniList**, or **MyAnimeList** inside **Settings → Integration** — your synced lists and progress bars pull right back in.
