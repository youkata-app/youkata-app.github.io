---
title: Trakt Integration Notice
description: How Youkata uses Trakt account data and how to disconnect it.
---

# Youkata — Trakt Integration Notice

> **Youkata uses Trakt but is not endorsed or certified by Trakt.**

## How Youkata Uses Trakt Data

When you choose to connect your Trakt account using the OAuth device-code flow, Youkata uses your Trakt data solely to provide watchlist and playback synchronization on your device:

- **Account Sign-In & Profile:** Authenticates your Trakt session via OAuth device code and reads your Trakt username to display your connected status in Settings.
- **Reading Watch State:** Fetches your Trakt Watchlist, Continue Watching (`/sync/playback`), Up Next progress, and Watched history to display synced lists and resume playback timestamps.
- **Writing Watch State & Scrobbling:** Updates your Trakt playback progress (start, pause, stop scrobbles) and adds or removes shows/movies from your Trakt Watchlist when you trigger those actions.
- **Local-Only Storage:** Your Trakt OAuth access token, refresh token, and cached sync state are stored locally on your device. Youkata does not send or store your Trakt tokens or watch history on any developer-operated backend server.

## How to Disconnect Trakt

You can disconnect your Trakt account at any time using either method:

1. **In Youkata:** Go to **Settings → Integration → Trakt Logout** and confirm disconnect. This deletes your stored Trakt tokens and clears cached Trakt playback data from your device.
2. **On Trakt.tv:** Visit your Trakt account **Settings → Connected Apps** (`https://trakt.tv/oauth/authorized_applications`) and revoke access for **Youkata**.
