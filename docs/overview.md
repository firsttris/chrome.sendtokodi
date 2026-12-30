---
description: >-
  SendToKodi documentation: install the browser extension, connect it to Kodi, send videos, fix connection
  problems and see how it is built.
---

# SendToKodi documentation

Send the video you are watching in **Chrome, Firefox, Edge** or another Chromium browser to your
[Kodi](https://kodi.tv) media center with one click: YouTube, Twitch, Vimeo, SoundCloud and
[1000+ other websites](https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md).

New here? [Install](installation.md), then [set it up](setup.md). For the short version, see the
[README on GitHub](https://github.com/firsttris/chrome.sendtokodi#readme).

<p align="center">
  <img src="popup.png" alt="The SendToKodi popup with the current tab's URL and the Play button" width="300">
  &nbsp;&nbsp;
  <img src="popup-settings.png" alt="Connection settings in the popup" width="300">
</p>

## Users

| | |
|---|---|
| [Installation](installation.md) | Stores, supported browsers and the Kodi add-on |
| [Setup](setup.md) | Kodi's remote control, the connection, several devices, HTTPS |
| [Usage](usage.md) | Popup, keyboard shortcuts, context menu, queue |
| [Troubleshooting](troubleshooting.md) | Every error message and what to do |
| [Privacy & permissions](privacy.md) | What is stored, what is sent, which permissions and why |

## Background

| | |
|---|---|
| [How it works](how-it-works.md) | The request to Kodi and the parts of the extension |
| [Development](development.md) | Local setup, checks, project structure, translations |
| [Releases](releases.md) | Tags, the GitHub release and the store uploads |

## The two halves of SendToKodi

The extension tells Kodi *what* to play; the **Kodi add-on** resolves the website with
[yt-dlp](https://github.com/yt-dlp/yt-dlp) and plays it. You need both:

- Browser extension (this site): [firsttris.github.io/chrome.sendtokodi](https://firsttris.github.io/chrome.sendtokodi/)
- [SendToKodi Kodi add-on](https://github.com/firsttris/plugin.video.sendtokodi): [firsttris.github.io/plugin.video.sendtokodi](https://firsttris.github.io/plugin.video.sendtokodi/)

> [!TIP]
> The extension reports success but the site does not play? That happens on the Kodi side: see the
> [add-on's troubleshooting](https://firsttris.github.io/plugin.video.sendtokodi/troubleshooting.html).
