<div align="center">

<h1>Watch it in the browser. Play it on Kodi.</h1>

<img src="./store-assets/banner/1280x800.png" alt="SendToKodi: a tablet sends the video from the browser to Kodi on the TV" width="900">

**The "cast to Kodi" button for Chrome, Firefox and Edge: YouTube, Twitch, Vimeo and 1000+ other websites.**

One click, and the video in your tab plays on the big screen, in the best quality the site offers, with Kodi's
player, subtitles and remote. No screen mirroring, no tracking, no server in between.

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/gbcpfpcacakaadapjcdchbdmdnfbnbaf?label=Chrome&logo=googlechrome&logoColor=white)](https://chrome.google.com/webstore/detail/sendtokodi/gbcpfpcacakaadapjcdchbdmdnfbnbaf)
[![Chrome Web Store Users](https://img.shields.io/endpoint?url=https%3A%2F%2Ffirsttris.github.io%2Fchrome.sendtokodi%2Fbadges%2Fchrome-users.json&logo=googlechrome&logoColor=white)](https://chrome.google.com/webstore/detail/sendtokodi/gbcpfpcacakaadapjcdchbdmdnfbnbaf)
[![Mozilla Add-on](https://img.shields.io/amo/v/sendtokodi?label=Firefox&logo=firefox&logoColor=white)](https://addons.mozilla.org/firefox/addon/sendtokodi/)
[![Mozilla Add-on Users](https://img.shields.io/amo/users/sendtokodi?label=Firefox%20Users)](https://addons.mozilla.org/firefox/addon/sendtokodi/)
[![Check Build](https://github.com/firsttris/chrome.sendtokodi/actions/workflows/check_build.yml/badge.svg)](https://github.com/firsttris/chrome.sendtokodi/actions/workflows/check_build.yml)
[![Release](https://img.shields.io/github/v/release/firsttris/chrome.sendtokodi?logo=github&label=release)](https://github.com/firsttris/chrome.sendtokodi/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow)](LICENSE.md)
[![Docs](https://img.shields.io/badge/Docs-firsttris.github.io-17b2e7)](https://firsttris.github.io/chrome.sendtokodi/)

[Why?](#why-sendtokodi) •
[Features](#features) •
[Quick start](#quick-start) •
[FAQ](#faq) •
[Documentation](https://firsttris.github.io/chrome.sendtokodi/) •
[Development](#development)

🖼️ **[Tour in pictures](https://firsttris.github.io/chrome.sendtokodi/)**: popup, context menu, shortcuts and several Kodi devices

🤖 **Let an agent set it up**: give Claude Code or another coding agent SSH access to your Kodi device for the Kodi side, see [Quick start](#quick-start)

<sub>Deutsch: SendToKodi ist die Browser-Erweiterung für Chrome, Firefox und Edge, die das Video im aktuellen Tab mit einem Klick auf Kodi abspielt, von YouTube, Twitch, Vimeo und über 1000 weiteren Websites. Die Erweiterung gibt es auf Deutsch und Englisch, in der [Dokumentation](https://firsttris.github.io/chrome.sendtokodi/de/) sind Startseite und Übersicht auf Deutsch, die übrigen Seiten auf Englisch.</sub>

</div>

## Why SendToKodi?

**You found a video on your laptop. You want to watch it on the TV.** 📺

Instead of mirroring your screen or typing a URL into Kodi, you click the SendToKodi icon, and Kodi plays the video
on its own. Your browser only sends the link; the
[SendToKodi Kodi add-on](https://github.com/firsttris/plugin.video.sendtokodi) resolves it with
[yt-dlp](https://github.com/yt-dlp/yt-dlp) and plays it.

**For whom?** Anyone who watches videos in Chrome, Firefox, Edge, Brave, Vivaldi or Opera and has Kodi 19 or newer
on a TV, streaming box or PC in the same network (or reachable through a VPN or reverse proxy), with the
[SendToKodi Kodi add-on](https://github.com/firsttris/plugin.video.sendtokodi) installed there.

- **One click, no copy and paste**: the URL of the current tab is already filled in
- **Kodi does the playing**: best quality, Kodi's player and remote, and your laptop can go to sleep
- **Private by design**: the extension may only talk to your Kodi, never to the websites you visit, and collects no data
- **Every browser**: Chrome, Firefox, Edge, Brave, Vivaldi, Opera, and Firefox for Android

## Features

In short; the details are on the linked page of the [documentation](https://firsttris.github.io/chrome.sendtokodi/).

| Area | What SendToKodi does |
|---|---|
| 🎬 [Play](https://firsttris.github.io/chrome.sendtokodi/usage.html) | Open the popup on any video page and press **Play**, or paste any URL and press `Enter`; **Stop** ends playback |
| 📋 [Queue](https://firsttris.github.io/chrome.sendtokodi/usage.html) | **Add to Queue** puts the video behind what is playing, without interrupting it |
| 🖱️ [Context menu](https://firsttris.github.io/chrome.sendtokodi/usage.html) | Right-click a link, video or page: **Play on Kodi** or **Add to Kodi queue**, without opening the video |
| ⌨️ [Shortcuts](https://firsttris.github.io/chrome.sendtokodi/usage.html) | `Alt+Shift+K` plays the current tab, `Alt+Shift+Q` queues it; the icon shows **✓** or **!** |
| 🔄 [Several devices](https://firsttris.github.io/chrome.sendtokodi/setup.html) | A connection for each Kodi (living room, bedroom, …), switchable in the popup, with an online badge |
| 🔐 [HTTPS and remote Kodi](https://firsttris.github.io/chrome.sendtokodi/setup.html) | Kodi behind a reverse proxy with HTTPS, or on another network through a VPN |
| 🔒 [Privacy](https://firsttris.github.io/chrome.sendtokodi/privacy.html) | No tracking, no analytics, access to your Kodi's address only, requested when you first need it |

Also: English and German, following the browser language, and Manifest V3.

## Screenshots

<table>
  <tr>
    <td width="50%" align="center"><img src="./store-assets/screenshots/popup.png" alt="The SendToKodi popup with the current tab's URL, the Play button and Add to Queue" width="340"><br><sub><b>Popup</b>: the current tab is already filled in</sub></td>
    <td width="50%" align="center"><img src="./store-assets/screenshots/popup-settings.png" alt="Connection settings in the popup: name, IP address, port, username and password" width="340"><br><sub><b>Connection</b>: address, port and login of your Kodi</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="./store-assets/screenshots/options.png" alt="The settings page with the connection list, the connection form, the Kodi setup steps and the shortcuts"><br><sub><b>Settings page</b>: several Kodi devices, the setup steps in Kodi and the shortcuts</sub></td>
  </tr>
</table>

## SendToKodi and the alternatives

| | How it works | Difference |
|---|---|---|
| Screen mirroring (Miracast, AirPlay, tab casting) | The laptop renders the video and streams its screen | Lower quality, the laptop has to stay on; with SendToKodi Kodi fetches the video itself |
| Chromecast | The site's own cast button sends the video to a Chromecast | Only sites with a cast button; SendToKodi works on every site yt-dlp supports, on the Kodi you already have |
| A Kodi add-on per site (e.g. a YouTube add-on) | Browse the site on the TV with the remote | Searching with a remote is slow; with SendToKodi you find the video in the browser and send it |
| Kore or the Kodi web interface | Paste the URL by hand | Works, but every time; the extension takes the URL from the tab |

## Quick start

1. **Install the extension** from the
   [Chrome Web Store](https://chrome.google.com/webstore/detail/sendtokodi/gbcpfpcacakaadapjcdchbdmdnfbnbaf),
   [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/sendtokodi/) or
   [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/sendtokodi/cfaaejdnkempodfadjkjfblimmakeaij).
   Brave, Vivaldi and Opera use the Chrome Web Store.
2. **Install the SendToKodi add-on in Kodi**: it resolves the website into a playable stream. Follow its
   [installation guide](https://firsttris.github.io/plugin.video.sendtokodi/installation.html).
3. **Allow remote control in Kodi**: *Settings → Services → Control*, turn on *Allow remote control via HTTP*, note
   the port (default `8080`) and set a username and password. The IP address is under
   *Settings → System information → Network*.
4. **Connect**: click the SendToKodi icon, then the ⚙️ gear, enter IP, port, username and password and click
   **Test Connection**. When the browser asks for access to your Kodi, click **Allow**.

**From an agent:** steps 2 and 3 happen on the Kodi device. For Kodi on LibreELEC, CoreELEC or a Linux box, give
Claude Code or another coding agent SSH access to it and say: "Install the SendToKodi add-on on my Kodi and turn on
remote control via HTTP with a username and password, following the
[add-on's installation guide](https://firsttris.github.io/plugin.video.sendtokodi/installation.html). Tell me the IP
address and port." Then install the extension and connect as in step 4.

When the badge says **Online**, open a video and press **Play**. Several devices, HTTPS and Kodi on another network:
[Setup guide](https://firsttris.github.io/chrome.sendtokodi/setup.html).

## FAQ

<details>
<summary><b>Which sites work?</b></summary>

Everything [yt-dlp supports](https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md), plus direct links to
media files. DRM-protected services (Netflix, Disney+, Prime Video) do not work.
</details>

<details>
<summary><b>Do I need the Kodi add-on?</b></summary>

Yes. The extension tells Kodi *what* to play; the [Kodi add-on](https://github.com/firsttris/plugin.video.sendtokodi)
resolves the link and plays it.
</details>

<details>
<summary><b>Kodi starts, but the video doesn't play. What now?</b></summary>

That is the Kodi add-on's part: update yt-dlp in its settings and see its
[troubleshooting guide](https://firsttris.github.io/plugin.video.sendtokodi/troubleshooting.html). Every message of
the extension itself, with cause and fix, is in the
[extension's troubleshooting guide](https://firsttris.github.io/chrome.sendtokodi/troubleshooting.html).
</details>

<details>
<summary><b>What does the extension store, and what may it access?</b></summary>

Your connections, including the Kodi password, in the browser's extension storage (synced with your browser account
if sync is on). Nothing else, and nothing is sent anywhere but to your Kodi.

| Permission | Why |
| --- | --- |
| Your Kodi's address (e.g. `http://192.168.1.100`) | To send commands to Kodi; requested when you first test a connection or play something |
| Active tab | To read the URL of the current tab, only when you click the icon or use a shortcut |
| Context menus | For *Play on Kodi* and *Add to Kodi queue* |
| Storage | To save your Kodi connections |

Details: [Privacy Policy](./PRIVACY.md) · [Privacy & permissions](https://firsttris.github.io/chrome.sendtokodi/privacy.html).
</details>

<details>
<summary><b>Does it work from a different network?</b></summary>

Only if the browser can reach Kodi's address, for example through a VPN or a reverse proxy with HTTPS. See
[Kodi on another network](https://firsttris.github.io/chrome.sendtokodi/setup.html#kodi-on-another-network).
</details>

<details>
<summary><b>Is there an Android or iOS version?</b></summary>

Firefox for Android runs the extension. Otherwise use Kore on Android and the Apple Shortcut on iPhone and Mac; both
are described in the [Kodi add-on's documentation](https://firsttris.github.io/plugin.video.sendtokodi/usage.html).
</details>

<details>
<summary><b>How do I change the shortcuts?</b></summary>

Open `chrome://extensions/shortcuts` (Chrome, Brave, …), `edge://extensions/shortcuts` (Edge) or, in Firefox,
`about:addons` → ⚙️ → *Manage Extension Shortcuts*.
</details>

## Documentation

Everything in detail, with search: **https://firsttris.github.io/chrome.sendtokodi/**. To get started
[Installation](https://firsttris.github.io/chrome.sendtokodi/installation.html) and
[Setup](https://firsttris.github.io/chrome.sendtokodi/setup.html), when something fails
[Troubleshooting](https://firsttris.github.io/chrome.sendtokodi/troubleshooting.html), for the background
[How it works](https://firsttris.github.io/chrome.sendtokodi/how-it-works.html). The source is in [docs/](docs/).

## Development

[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Bun](https://img.shields.io/badge/Bun-000000?logo=bun&logoColor=white)](https://bun.sh)
[![Solid](https://img.shields.io/badge/Solid-2c4f7c?logo=solid&logoColor=white)](https://www.solidjs.com)
[![Vite](https://img.shields.io/badge/Vite-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-17b2e7)](https://firsttris.github.io/chrome.sendtokodi/how-it-works.html)

Requires [Bun](https://bun.sh) (the version in `packageManager` in `package.json`) and Git.

```bash
git clone https://github.com/firsttris/chrome.sendtokodi.git && cd chrome.sendtokodi
bun install
bun run start           # development build with hot reload into dist/, Firefox: bun run start:firefox
```

Then load `dist/` as an unpacked extension (`chrome://extensions/` → *Developer mode* → *Load unpacked*). Firefox,
checks, tests and releases: [CONTRIBUTING.md](./CONTRIBUTING.md) and
[Development](https://firsttris.github.io/chrome.sendtokodi/development.html).

| Folder | Content |
|---|---|
| `src/background.ts` | Service worker (event page in Firefox): context menu, keyboard shortcuts, badge |
| `src/components` | Popup, settings page, connection form and manager |
| `src/provider` | State: saved connections and Kodi actions |
| `src/lib` | JSON-RPC client for Kodi, plugin URLs, permissions, connection storage, with tests |
| `public/_locales` | Translations (`en`, `de`) |
| `store-assets` | Banners, screenshots and the store description |
| `docs`, `website` | The documentation and the Astro Starlight project that builds it |

## Contributing

Bug reports, ideas and pull requests are welcome! If a site does not play although the extension reports success,
the cause is on the Kodi side: please report it at the
[Kodi add-on](https://github.com/firsttris/plugin.video.sendtokodi/issues). Please run
`bun run check && bun run typecheck && bun run test` before opening a pull request.

**Thanks to our contributors:**
[@eeshugerman](https://github.com/eeshugerman) (Mozilla support, [#3](https://github.com/firsttris/chrome.sendtokodi/pull/3)),
[@mauman](https://github.com/mauman) (Firefox manifest fixes, [#14](https://github.com/firsttris/chrome.sendtokodi/pull/14)).

---

<div align="center">

⭐ **Like SendToKodi?** A [star on GitHub](https://github.com/firsttris/chrome.sendtokodi) helps others find it.

[Report a bug](https://github.com/firsttris/chrome.sendtokodi/issues/new) &nbsp;·&nbsp; [Request a feature](https://github.com/firsttris/chrome.sendtokodi/issues/new) &nbsp;·&nbsp; [Documentation](https://firsttris.github.io/chrome.sendtokodi/) &nbsp;·&nbsp; [Kodi add-on](https://github.com/firsttris/plugin.video.sendtokodi)

<sub>License: <a href="LICENSE.md">MIT</a> · © Tristan Teufel and contributors<br>
Kodi is a trademark of the XBMC Foundation. Chrome, Firefox and Edge are trademarks of their owners. This project is not affiliated with the XBMC Foundation, Google, Mozilla or Microsoft.</sub>

</div>
