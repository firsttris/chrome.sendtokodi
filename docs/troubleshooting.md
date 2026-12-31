---
description: >-
  Fix SendToKodi errors: Kodi not reachable, wrong username or password, access not granted, video does not
  play, shortcuts do not work.
---

# Troubleshooting

Find the message the extension shows. Connection errors are between browser and Kodi; playback errors are the Kodi
add-on's part.

## Connection errors

### "Connection failed – Kodi not reachable"

Nothing answers at the address. Check:

- Kodi is running, on the same network as your computer.
- IP address and port are right. The IP can change after a router restart: give Kodi a fixed one.
- In Kodi (*Settings → Services → Control*), **Allow remote control via HTTP** and **Allow remote control from
  applications on other systems** are on.
- **Use HTTPS** is off, unless a reverse proxy with a certificate is in front.
- No firewall on the Kodi device (Windows Defender Firewall, ufw) blocks the port.

Test in a browser tab: `http://<ip>:<port>/jsonrpc` should ask for username and password, then show Kodi's JSON-RPC
page.

### "Kodi did not respond in time – check IP address and port"

No answer within eight seconds. Usually the IP belongs to another device, the port is not Kodi's, or Kodi is in
standby. Check the address and whether Kodi is awake.

### "Wrong username or password"

Kodi answered *401 Unauthorized*. Use exactly the login from Kodi's *Settings → Services → Control*; both are case-sensitive. Behind a reverse proxy,
it must forward the `Authorization` header.

### "Access to Kodi was not granted. Please allow access when asked."

The permission prompt was dismissed or denied. Click **Test Connection** (or **Play**) again and choose **Allow**.

The context menu and shortcuts cannot show the prompt, so do this once in the popup or settings page. In Firefox
you can also check `about:addons` → SendToKodi → *Permissions*.

### "No IP address configured – please set up the connection in the settings"

Enter the address in the settings, or pick another connection in the dropdown.

### "Kodi responded with an error (…)"

The number is the HTTP status (other than 200 and 401):

- `403`: Kodi's web server denies the request.
- `404`: a web server, but not Kodi's JSON-RPC (a wrong reverse proxy path, for example).

### The status badge says "Unknown"

You have not granted access to this Kodi yet. Click **Test Connection**.

## Playback errors

### "Kodi error: … – is the SendToKodi addon installed?"

Kodi refused the request, almost always because the
[SendToKodi Kodi add-on](https://github.com/firsttris/plugin.video.sendtokodi) is missing, disabled or outdated.
[Install or update it](https://firsttris.github.io/plugin.video.sendtokodi/installation.html) and enable it under
*Add-ons → My add-ons → Video add-ons*.

### Kodi shows "Could not resolve the url" or starts but doesn't play

The extension did its job; yt-dlp in the Kodi add-on failed, often because the website changed.

1. In Kodi: *SendToKodi → Configure → yt-dlp → Update yt-dlp now*. If that does not help, switch the release channel
   to *Nightly*.
2. For YouTube, check in the same settings that the JavaScript runtime (Deno) is installed.
3. See the [add-on's troubleshooting](https://firsttris.github.io/plugin.video.sendtokodi/troubleshooting.html) for
   yt-dlp error messages.
4. Still failing? [Report it to the add-on](https://github.com/firsttris/plugin.video.sendtokodi/issues) with the URL
   and Kodi's log.

### The video plays on Kodi, but in low quality

Check *Maximum resolution* and the DASH manifest builder in the
[add-on's settings](https://firsttris.github.io/plugin.video.sendtokodi/settings.html#adaptive).

## Other problems

### The shortcuts don't work

- Another extension or the browser may use `Alt+Shift+K` or `Alt+Shift+Q`: [assign other keys](usage.md#keyboard-shortcuts).
- A browser-internal page (`chrome://`, `about:`) has no URL to send.
- Access to Kodi must be granted once, in the popup or settings page.

### The context menu entries are missing

Restart the browser once, also after an update. The entries sit in a *SendToKodi* submenu.

### Settings are gone after reinstalling or on another computer

Removing the extension deletes the connections. They sync only with browser sync on for extensions, and only within
the same browser (not from Chrome to Firefox).

### The popup is empty or shows only a spinner

Reload the extension (`chrome://extensions` → reload, or `about:addons` → disable and enable). Still empty?
[Open an issue](https://github.com/firsttris/chrome.sendtokodi/issues) with the browser version and the errors from
the extension's console (`chrome://extensions` → *Details* → *Inspect views*).

## Reporting a bug

[Open an issue](https://github.com/firsttris/chrome.sendtokodi/issues) with:

- browser and version, Kodi version
- the exact error message
- for connection problems: what `http://<ip>:<port>/jsonrpc` shows in a browser tab

Playback problems belong in the [add-on's issues](https://github.com/firsttris/plugin.video.sendtokodi/issues).
