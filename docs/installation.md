---
description: >-
  Install the SendToKodi extension in Chrome, Firefox, Edge, Brave, Vivaldi, Opera or Firefox for Android,
  and the Kodi add-on it needs.
---

# Installation

Install the extension from your browser's store, then the add-on in Kodi. Updates arrive automatically.

| Browser | Store |
|---|---|
| **Chrome** | [Chrome Web Store](https://chrome.google.com/webstore/detail/sendtokodi/gbcpfpcacakaadapjcdchbdmdnfbnbaf) |
| **Firefox** (desktop and Android) | [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/sendtokodi/) |
| **Edge** | [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/sendtokodi/cfaaejdnkempodfadjkjfblimmakeaij) |
| **Brave, Vivaldi, Opera, Arc** and other Chromium browsers | [Chrome Web Store](https://chrome.google.com/webstore/detail/sendtokodi/gbcpfpcacakaadapjcdchbdmdnfbnbaf) (Opera may ask for the *Install Chrome Extensions* add-on first) |

Then pin the icon to the toolbar, so the popup is one click away:

- Chrome: puzzle-piece icon → pin
- Firefox: right-click the toolbar → *Customize toolbar*

## Requirements

- **Firefox 140 or newer**, Firefox for Android 142 or newer. Any current Chrome or Edge.
- **Kodi 19 or newer** with the [Kodi add-on](#the-kodi-add-on).
- The browser must reach Kodi over the network, usually the same home network
  ([other cases](setup.md#kodi-on-another-network)).

## The Kodi add-on

The **[SendToKodi Kodi add-on](https://github.com/firsttris/plugin.video.sendtokodi)** plays the link the
extension sends. Without it, Kodi answers with an error.

1. Download [repository.sendtokodi-1.0.0.zip](https://github.com/firsttris/repository.sendtokodi/raw/refs/heads/master/repository.sendtokodi-1.0.0.zip)
   to a place your Kodi can reach.
2. In Kodi: *Add-ons → Install from zip file* and pick the ZIP (allow *Unknown sources* once if Kodi asks).
3. *Add-ons → Install from repository → SendToKodi Repository → Video add-ons → SendToKodi → Install*.

The repository keeps the add-on up to date. The
[full installation guide](https://firsttris.github.io/plugin.video.sendtokodi/installation.html) also covers the
first start, which downloads yt-dlp and the Deno JavaScript runtime.

## Install from source

For a development build or an unreleased version, [build it yourself](development.md) and load the `dist` folder
as an unpacked extension. It can sit next to the store install, with separate settings.

## Updating and uninstalling

The stores update the extension. To uninstall, right-click the icon → *Remove from Chrome* / *Remove Extension*.

> [!WARNING]
> Uninstalling also deletes your saved connections. The Kodi add-on is uninstalled separately, in Kodi.
