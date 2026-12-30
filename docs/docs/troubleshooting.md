---
title: Troubleshooting
description: Fixes for common Android TV, Fire TV, Windows install, playback, subtitle, and network issues in Youkata.
---

# Troubleshooting

Most issues come down to device permissions, network blocking, or low-RAM TV hardware. Try the steps below before reporting a bug.

## Installation Issues

### Android says "App not installed" or blocks the APK
- Make sure you enabled **Install unknown apps** for the app opening the APK (Downloader, File Manager, etc.).
- Keep at least **150 MB** of free storage for smooth installation and updates.
- Confirm you downloaded an official APK from the [Download page](/download/).
- Play Protect may warn because Youkata is distributed outside Google Play. Tap **More details → Install anyway** only if downloaded from our official mirrors.

### Windows SmartScreen blocks the installer
- Click **More info → Run anyway** only if you downloaded from `github.com/demisenode/rc-store` or `github.com/demisenode/developer-builds`.

## Playback & Network Issues

### Infinite buffering or videos fail to start
- Switch to **Auto Source** or try another available source option inside the episode view.
- Open **Settings** and try toggling **DNS over HTTPS (DoH)** if your ISP blocks certain connections.
- On Android, try switching the **HTTP Client** setting (e.g., OkHttp vs Cronet) if your device has QUIC issues.
- Clear temporary app cache if playback broke after a long session.

### Subtitles look wrong or are missing
- Check the subtitle track menu inside the player and switch between available tracks.
- For **ASS/SSA** styling issues, reset custom subtitle text style overrides in Settings and re-test.
- Update to the latest Stable or Beta build — recent releases fixed font outline rendering and multi-track subtitle selection.

## Low-RAM Android TV & Fire Stick Tips

- Youkata v5.15.4 enables `largeHeap` and bounded buffers for low-memory TV sticks.
- Turn down extra UI animations in **Settings** if navigation feels sluggish on older hardware.
- Close background streaming apps or restart your TV periodically.

## Reporting a Bug

Need help? Join **[Discord](https://discord.gg/hcpskm2aWm)** and include:
- Your device model (e.g., Fire Stick 4K, Chromecast, Windows 11 x64)
- Youkata version (found in Settings)
- Whether you are on **Stable** or **Beta**
- Crash logs from `Downloads/Youkata_CrashLogs/` on Android if the app crashed
