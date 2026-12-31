---
description: >-
  SendToKodi collects no data. What it stores, what it sends to your Kodi, and why it needs each browser
  permission.
---

# Privacy & permissions

SendToKodi collects **no data**: no tracking, no analytics, no server of the developer. Your browser talks only to
the Kodi you configure.

## What the extension stores

| Data | Why |
|---|---|
| Your connections: name, address, port, username, password, HTTPS on/off | To connect to Kodi |
| The selected connection | To remember the active device |

Both are in the browser's extension storage (`chrome.storage.sync`); with browser sync on, your browser vendor syncs
them between your own devices.

> [!IMPORTANT]
> The password is stored as you entered it, because Kodi needs it in every request (HTTP basic authentication). It
> only leaves your browser in requests to your Kodi (and in browser sync, if on).

Removing a connection or the extension deletes the data.

## What the extension sends, and to whom

Only to your Kodi:

- The URL of the current tab, a link or a media element, when you click *Play* or *Add to Queue*, use a shortcut or
  the context menu.
- For a queued item, the selected text or page title as its label.
- A ping (`JSONRPC.Ping`), to show whether Kodi is reachable.

Nothing goes to the developer, the stores or third parties. The extension loads no remote code or resources.

## Permissions

| Permission | Why |
|---|---|
| **Access to your Kodi's address** (optional host permission, e.g. `http://192.168.1.100/*`) | To send requests to Kodi. Asked when you first test or play, for that address only |
| **Active tab** (`activeTab`) | To read the current tab's URL and title, only when you click the icon or use a shortcut |
| **Context menus** (`contextMenus`) | For *Play on Kodi* and *Add to Kodi queue* |
| **Storage** (`storage`) | To save your connections |

It never asks for access to all websites, cannot read their content, records no history and uses no cookies.

In Firefox, `about:addons` → SendToKodi → *Permissions* shows the granted Kodi addresses and lets you revoke them.

## Open source

The [code is on GitHub](https://github.com/firsttris/chrome.sendtokodi), the store packages are built from it by a
[public workflow](releases.md), and Mozilla reviews the source of every Firefox release.

## Privacy policy

The policy linked from the stores is
[PRIVACY.md](https://github.com/firsttris/chrome.sendtokodi/blob/master/PRIVACY.md); its history is in the Git log.
Questions: [open an issue](https://github.com/firsttris/chrome.sendtokodi/issues).
