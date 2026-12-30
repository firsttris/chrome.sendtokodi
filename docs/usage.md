---
description: >-
  Use SendToKodi: play or queue the current tab, keyboard shortcuts Alt+Shift+K and Alt+Shift+Q, right-click
  Play on Kodi, paste any URL.
---

# Usage

Send a video with one click, one shortcut or one right-click: the extension sends the URL, Kodi plays it. That
works on every site yt-dlp supports and with direct links to media files.

## The popup

Click the icon on a video page. The **Stream URL** field already holds the current tab's URL.

| Control | What it does |
|---|---|
| **Play** (`Enter` in the URL field) | Plays on the active device; the popup closes when Kodi accepts |
| **Add to Queue** | Appends to Kodi's playlist without interrupting; if nothing plays, the item waits there |
| **Stop** | Stops all players on Kodi |
| Connection dropdown | Switches the Kodi device |
| ⚙️ | Connection settings; ↗ there opens the full settings page |

The badge next to **Kodi Connection** shows **Online**, **Offline** or **Unknown** (no access granted yet).

<p align="center">
  <img src="popup.png" alt="The SendToKodi popup with the current tab's URL and the Play button" width="300">
</p>

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Alt+Shift+K` | Play the current tab on Kodi |
| `Alt+Shift+Q` | Add it to Kodi's queue |

The toolbar icon shows **✓** for a few seconds when Kodi accepted, **!** when something went wrong: hover to read
why. A missing connection or permission opens the settings page.

Change the shortcuts here (the settings page shows the current ones):

- Chrome, Brave, Vivaldi, Opera: `chrome://extensions/shortcuts`
- Edge: `edge://extensions/shortcuts`
- Firefox: `about:addons` → ⚙️ → *Manage Extension Shortcuts*

## The context menu

Right-click a link, video, audio element or page; the entries are in the **SendToKodi** submenu. That sends a video
without opening it, for example a thumbnail on a YouTube channel page.

| Entry | What it sends |
|---|---|
| **Play on Kodi** | The link under the cursor; on a video or audio element its source; else the page URL |
| **Add to Kodi queue** | The same, appended to the playlist, labeled with the selected text (link) or page title |

The toolbar icon shows the result, as with the shortcuts.

## Any URL

Paste into **Stream URL** and press `Enter` or **Play**: pages of supported sites, playlist and channel URLs, direct
video or audio files (`.mp4`, `.mp3`, `.m3u8`). A playlist URL queues all entries and starts the first.

## Playlists on Kodi

Queue several videos and Kodi plays them in order. It is Kodi's normal video playlist: rearrange it in the player's
menu (*Playlist*) or mix in items from your library.

## Several Kodi devices

The device picked in the dropdown applies to popup, shortcuts and context menu, and is remembered.
[Add more devices](setup.md#several-kodi-devices).

## What the extension does not do

- It does not read or change the pages you visit; it takes the URL only when you act.
- It does not resolve videos. Sites and quality are up to yt-dlp in the Kodi add-on
  ([its documentation](https://firsttris.github.io/plugin.video.sendtokodi/usage.html)).
- It only plays, queues and stops. For a full remote, use Kodi's web interface or
  [Kore](https://play.google.com/store/apps/details?id=org.xbmc.kore).
