---
title: Tracking & Sync
description: Connect Trakt, AniList, and MyAnimeList to sync watchlists, Continue Watching, and playback progress in Youkata.
---

# Tracking & Sync

Youkata connects directly from your device to **Trakt**, **AniList**, and **MyAnimeList**. No developer-operated server stores your account tokens or watch history.

<ScreenshotFrame
  src="/screenshots/tracking-trakt-qr.webp"
  alt="Youkata Trakt QR code pairing modal and Integration settings"
  caption="Settings → Integration showing Trakt QR pairing, AniList, MyAnimeList, and Simkl options."
/>

<ScreenshotFrame
  src="/screenshots/tracking-trakt-mylist.webp"
  alt="Youkata MyList synced with Trakt Movies and Shows"
  caption="Trakt Movies & Shows MyList showing Continue, Watchlist, and Watched tabs with progress bars."
/>

<ScreenshotFrame
  src="/screenshots/mylist-anilist-tv.webp"
  alt="Youkata MyList synced with AniList on Android TV"
  caption="MyList synced with AniList showing Current, Planning, Completed, Dropped, Paused, and Repeating tabs with progress bars."
/>

## Supported Trackers

| Service | What Syncs | Sign-In Method |
| --- | --- | --- |
| **Trakt** | Watchlist, Continue Watching, Up Next, watched history, playback scrobbling | QR code / OAuth device code |
| **AniList** | Anime list, watching status, episode progress bars | OAuth sign-in |
| **MyAnimeList** | Anime list, watching status, episode progress bars | OAuth sign-in |

## Setting Up Trakt

1. Open **Settings → Integration** in Youkata.
2. Select **Trakt Login** to display the QR code and short activation code.
3. Scan the QR code on your phone (or visit Trakt's device activation URL) and approve **Youkata**.
4. Once paired, Youkata pulls your **Watchlist**, **Continue Watching**, and **Up Next** shelves automatically.

> **Trakt Notice:** Youkata uses Trakt but is not endorsed or certified by Trakt. Read the full [Trakt Integration Notice](/trakt-notice/).

## Setting Up AniList & MyAnimeList

1. Go to **Settings → Integration**.
2. Choose **AniList** or **MyAnimeList** and follow the sign-in flow.
3. Your synced cards show episode progress bars and universal timestamps right inside Youkata.

## Disconnecting an Account

- **Inside Youkata:** Open **Settings → Integration**, select the tracker logout option, and confirm. This wipes locally saved tokens and cached sync data.
- **From the tracker website:** Revoke **Youkata** under your Trakt, AniList, or MyAnimeList **Connected Apps** settings at any time.
