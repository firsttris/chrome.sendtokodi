---
description: >-
  How SendToKodi works: the JSON-RPC request to Kodi, the plugin URL, optional host permissions, the popup,
  background worker and storage.
---

# How it works

The extension gets a URL from the browser to Kodi and reports whether Kodi accepted it. Resolving and playing it is
the Kodi add-on's job.

## The request to Kodi

Kodi has a [JSON-RPC API](https://kodi.wiki/view/JSON-RPC_API) on its web server. The extension sends one `POST` to
`http://<ip>:<port>/jsonrpc` with HTTP basic authentication and the method `Player.Open`:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "Player.Open",
  "params": {
    "item": {
      "file": "plugin://plugin.video.sendtokodi/?https://www.youtube.com/watch?v=TLNdBIRTNM4"
    }
  }
}
```

The `file` is a plugin URL of the SendToKodi Kodi add-on, which resolves the website with yt-dlp and hands the
stream to Kodi's player. There are two forms:

| Action | Plugin URL |
|---|---|
| Play | `plugin://plugin.video.sendtokodi/?<media URL>` (the legacy form; the add-on reads everything after `?` as the URL, so it is not encoded) |
| Queue | `plugin://plugin.video.sendtokodi/?action=queue&url=<encoded URL>&title=<encoded title>` |

- *Stop* calls `Player.GetActivePlayers`, then `Player.Stop` for each player.
- The reachability check calls `JSONRPC.Ping`.
- Requests time out after eight seconds. The code is in `src/lib/kodi.ts`, with tests next to it.

> [!NOTE]
> Kodi answers `"result": "OK"` before it resolves the website. So the extension can report success while Kodi then
> shows *Could not resolve the url*.

The add-on documents the [plugin URL in full](https://firsttris.github.io/plugin.video.sendtokodi/integration.html).

## Errors

`sendJsonRpc` turns every failure into a `KodiError` with a code, and the UI translates the code into a message:

| Code | Cause | Message |
|---|---|---|
| `noHost` | The connection has no address | *No IP address configured* |
| `permission` | The host permission for the address was not granted | *Access to Kodi was not granted* |
| `timeout` | No answer within eight seconds | *Kodi did not respond in time* |
| `unreachable` | `fetch` failed (connection refused, DNS, TLS) | *Connection failed – Kodi not reachable* |
| `unauthorized` | HTTP 401 | *Wrong username or password* |
| `http` | Another HTTP status, or invalid JSON | *Kodi responded with an error* |
| `rpc` | A JSON-RPC error from Kodi, typically because the add-on is missing | *Kodi error: … – is the SendToKodi addon installed?* |

Only `timeout` and `unreachable` mark a connection as *Offline*; a 401 proves Kodi is there.

## Permissions: optional host access

The extension is Manifest V3:

- `activeTab` gives URL and title of the current tab, only after a click on the icon or a shortcut.
- `storage` and `contextMenus` cover settings and menu entries.
- The Kodi address is an **optional host permission** (`optional_host_permissions` for `http://*/*` and
  `https://*/*`). Nothing is granted at install time.
- `chrome.permissions.request` asks for the connection's origin (`http://192.168.1.100/*`). Match patterns have no
  ports, so one grant covers every port of that host.

Browsers only allow the prompt inside a user gesture; in Firefox it must be the first asynchronous call in the click
handler. The background worker cannot prompt: it checks `chrome.permissions.contains`, shows the error on the badge
and opens the settings page.

## Parts of the extension

```mermaid
flowchart LR
    subgraph Browser
        P[Popup<br>popup.html → src/popup.tsx]
        O[Settings page<br>options.html → src/options.tsx]
        B[Background worker<br>src/background.ts<br>context menu, shortcuts, badge]
        S[(chrome.storage.sync<br>connections)]
        K[src/lib/kodi.ts<br>JSON-RPC client]
        P & O --> S
        B --> S
        P & O & B --> K
    end
    K -- "POST /jsonrpc" --> Kodi
```

### Popup and settings page

One Solid.js app (`src/renderApp.tsx`) with different root components:

- `StoreProvider` holds the connections and writes them to storage with a short debounce, because sync storage limits
  writes per minute.
- `ApiProvider` runs the Kodi actions and holds the status message and reachability.

### Background worker

- Registers the two context menu entries on install and browser start.
- Handles menu clicks and the two commands with the active connection.
- Shows no UI: the result is a badge (**✓** or **!**, message as tooltip) for four seconds.
- Runs as an event page in Firefox.

### Storage and translations

- `chrome.storage.sync` holds the connections and the selected ID. On load, missing IDs and ports and duplicate names
  are repaired, so old data keeps working.
- `public/_locales/<lang>/messages.json` via `chrome.i18n`: English and German, picked by the browser's UI language.

## Firefox and Chrome from one source

The manifest is shared. At build time `vite.config.ts` adjusts it for Firefox:

- The background script becomes an event page instead of a service worker.
- `browser_specific_settings.gecko` sets the add-on ID, the minimum version and "no data collected".

Everything else, including the `chrome.*` namespace, works in Firefox as is.

## Why it is built this way

- **No content scripts.** No code in your pages: fast, few permissions, nothing breaks when sites change.
- **No server in between.** Nothing to host, trust or go offline.
- **Resolving on the Kodi side.** yt-dlp runs where the video plays, and the same add-on serves Android, iOS and
  scripts.
- **Optional host permission instead of `<all_urls>`.** The prompt names the one address.
