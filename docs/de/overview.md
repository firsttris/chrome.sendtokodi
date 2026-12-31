---
title: Übersicht
description: >-
  Die Doku zu SendToKodi: Erweiterung installieren, mit Kodi verbinden, Videos senden, Verbindungsprobleme
  lösen und verstehen, wie alles gebaut ist.
---

# Doku zu SendToKodi { #sendtokodi-documentation }

Schick das Video, das du in **Chrome, Firefox, Edge** oder einem anderen Chromium-Browser ansiehst, mit einem
Klick an dein [Kodi](https://kodi.tv): YouTube, Twitch, Vimeo, SoundCloud und
[über 1000 weitere Websites](https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md).

Neu hier? Erst [installieren](../installation.md), dann [einrichten](../setup.md). Die Kurzfassung steht im
[README auf GitHub](https://github.com/firsttris/chrome.sendtokodi#readme). Die verlinkten Seiten sind auf Englisch.

<p align="center">
  <img src="../popup.png" alt="Das Popup von SendToKodi mit der URL des aktuellen Tabs" width="300">
  &nbsp;&nbsp;
  <img src="../popup-settings.png" alt="Die Verbindung im Popup" width="300">
</p>

## Für Anwender { #users }

| | |
|---|---|
| [Installation](../installation.md) | Stores, unterstützte Browser und das Kodi-Addon |
| [Einrichtung](../setup.md) | Fernsteuerung in Kodi, Verbindung, mehrere Geräte, HTTPS |
| [Benutzung](../usage.md) | Popup, Tastenkürzel, Kontextmenü, Warteschlange |
| [Fehlersuche](../troubleshooting.md) | Jede Fehlermeldung und was du tun kannst |
| [Datenschutz und Rechte](../privacy.md) | Was gespeichert und gesendet wird, welche Rechte und warum |

## Hintergrund { #background }

| | |
|---|---|
| [So funktioniert es](../how-it-works.md) | Die Anfrage an Kodi und die Teile der Erweiterung |
| [Entwicklung](../development.md) | Lokale Einrichtung, Prüfungen, Projektaufbau, Übersetzungen |
| [Releases](../releases.md) | Tags, GitHub-Release und Uploads in die Stores |

## Die zwei Hälften von SendToKodi { #the-two-halves-of-sendtokodi }

Die Erweiterung sagt Kodi, *was* es abspielen soll; das **Kodi-Addon** löst die Website mit
[yt-dlp](https://github.com/yt-dlp/yt-dlp) auf und spielt sie ab. Du brauchst beide:

- Browser-Erweiterung (diese Seite): [firsttris.github.io/chrome.sendtokodi](https://firsttris.github.io/chrome.sendtokodi/)
- [Kodi-Addon SendToKodi](https://github.com/firsttris/plugin.video.sendtokodi): [firsttris.github.io/plugin.video.sendtokodi](https://firsttris.github.io/plugin.video.sendtokodi/)

> [!TIP]
> Die Erweiterung meldet Erfolg, aber die Website läuft nicht? Das passiert auf der Kodi-Seite: siehe
> [Fehlersuche des Addons](https://firsttris.github.io/plugin.video.sendtokodi/troubleshooting.html).
