---
description: >-
  Connect SendToKodi to Kodi: allow remote control via HTTP, enter address and password, grant access, add
  devices, use HTTPS behind a reverse proxy.
---

# Setup

Three steps, two minutes, once per Kodi device.

## 1. Allow remote control in Kodi

1. In Kodi, open *Settings → Services → Control*.
2. Turn on **Allow remote control via HTTP**.
3. Note the **port** (default `8080`) and set a **username** and a **password** (current Kodi versions require one).
4. Leave **Allow remote control from applications on other systems** on. Only if the browser runs on the Kodi
   device itself is *Allow remote control from applications on this system* enough.

The IP address is under *Settings → System information → Network*. Give the device a fixed IP in your router, or
use its hostname, so the address survives a restart.

> [!TIP]
> Already using the Kore app? Then these settings are on: use the same address, username and password.

## 2. Enter the connection

1. Click the SendToKodi icon, then the ⚙️ gear (the first time, **Open settings** does the same).
2. Enter **IP address** or hostname, **port**, **username** and **password**. Leave **Use HTTPS** off; Kodi only
   speaks HTTP ([HTTPS](#https-behind-a-reverse-proxy)).
3. Give the connection a **name**, such as *Living room*. Everything is saved as you type.

For more room, open the full settings page: the ↗ icon in the popup's settings, or *Extension options* in your
browser's extension manager.

<p align="center">
  <img src="options.png" alt="The settings page with the connection list, the connection form, the Kodi setup steps and the shortcuts" width="100%">
</p>

## 3. Test the connection and grant access

Click **Test Connection** and **Allow** the access the browser asks for, for example to `http://192.168.1.100`.
The extension asks only for this address, never for the websites you visit ([why](privacy.md#permissions)).

*Connection successful* and the badge **Online** mean you are done: open a video and press **Play**.

> [!IMPORTANT]
> Test the connection once before you use the context menu or a shortcut: the browser can only ask for access
> from the popup or the settings page.

## Several Kodi devices

- Add one with **New connection** on the settings page (or **+**, *New*, in the popup's settings). Each has its own name,
  address, login and permission prompt.
- The dropdown in the popup picks the active device, also for the context menu and the shortcuts.
- The badge shows whether it is **Online** or **Offline**.

Connections are stored in your browser, and synced between your computers if browser sync is on.

## HTTPS behind a reverse proxy

Turn on **Use HTTPS** only if a reverse proxy (nginx, Caddy, Traefik) with a valid certificate forwards to Kodi's
HTTP port.

- Enter the proxy's hostname and port (`443` for standard HTTPS) and Kodi's username and password.
- The proxy must pass the `Authorization` header through.
- A self-signed certificate is refused until you trust it.

## Kodi on another network

The browser must reach Kodi's address directly:

- A **VPN** into the home network (WireGuard, Tailscale, the router's own): Kodi's local address works as at home.
- A **reverse proxy** with HTTPS and authentication, as above.

> [!WARNING]
> Never expose Kodi's HTTP port to the internet: its basic authentication is not meant for that.

## Changing or removing a connection

Select it on the settings page and edit the fields (saved automatically), or press **Delete** twice. Deleting the
last one leaves an empty connection.
