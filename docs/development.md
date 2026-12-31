---
description: >-
  Develop SendToKodi: tech stack, local setup with hot reload, loading it in Chrome and Firefox, checks,
  project structure, translations.
---

# Development

Bug reports and ideas go to the [issues](https://github.com/firsttris/chrome.sendtokodi/issues), code changes as a
pull request against `master`.

> [!NOTE]
> A website that doesn't play on Kodi is usually a matter for the
> [Kodi add-on](https://github.com/firsttris/plugin.video.sendtokodi) (yt-dlp), not this extension.

## Tech stack

TypeScript · [Solid.js](https://www.solidjs.com/) · [Vite](https://vite.dev/) with [CRXJS](https://crxjs.dev/) ·
[Tailwind CSS v4](https://tailwindcss.com/) · [Biome](https://biomejs.dev/) · [Vitest](https://vitest.dev/)

UI in the [shadcn/ui](https://ui.shadcn.com/) look: tokens in `src/index.css`, primitives (Button, Input, Switch,
Alert, …) in `src/components/ui.tsx`, icons from [Lucide](https://lucide.dev/).

## Setup

Requirements: [Bun](https://bun.sh/) (the version in `packageManager` in `package.json`; CI uses the same).

```bash
git clone https://github.com/firsttris/chrome.sendtokodi.git
cd chrome.sendtokodi
bun install

# Development build with hot reload
bun run start
bun run start:firefox   # Firefox variant

# Production builds into dist/
bun run build
bun run build:firefox
```

## Load the extension

### Chrome, Edge, Brave

1. Open `chrome://extensions/` (`edge://extensions/` in Edge).
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the `dist` folder.

### Firefox

1. Open `about:debugging`.
2. Click **This Firefox** → **Load Temporary Add-on…**.
3. Pick `dist/manifest.json`.

With `bun run start` the extension reloads on code changes. Firefox drops a temporary add-on when it closes.

## Checks and tests

```bash
bun run check       # lint & format (Biome)
bun run format      # apply Biome's formatting
bun run typecheck   # tsc
bun run test        # Vitest
```

CI also runs both builds and `web-ext lint` on every pull request ([details](releases.md#continuous-integration)).
Unit tests cover the JSON-RPC client (`src/lib/kodi.test.ts`) and the connections (`src/lib/connections.test.ts`);
add tests next to the code you change.

## Project structure

| Path | Contents |
|---|---|
| `manifest.json` | The extension manifest (Manifest V3). The version comes from `package.json` at build time; `vite.config.ts` adapts it for Firefox. |
| `popup.html`, `options.html` | The two HTML entry points |
| `src/popup.tsx`, `src/options.tsx`, `src/renderApp.tsx` | Mount the popup and the settings page with the providers |
| `src/background.ts` | Service worker (event page in Firefox): context menu, keyboard shortcuts, badge |
| `src/components/` | UI components: `Popup`, `Settings`, `Form`, `ConnectionManager`, `SelectOne`, `StatusMessage`, the primitives in `ui.tsx` and the icons |
| `src/provider/` | State: saved connections (`StoreProvider`) and Kodi actions (`ApiProvider`) |
| `src/lib/` | `kodi.ts` (JSON-RPC client, plugin URLs, permissions), `connections.ts` (storage, defaults, names), `types.ts`, with tests |
| `src/utils/i18n.ts` | `t()` for `chrome.i18n` and the error message mapping |
| `src/index.css` | Tailwind and the design tokens |
| `public/_locales/` | Translations (`en`, `de`) |
| `public/icons/` | Extension icons |
| `store-assets/` | Banners, screenshots and the store description |
| `docs/`, `website/` | This documentation and the website built from it |
| `.github/workflows/` | CI, version bump, release and docs workflows |

## Translations

Texts are in `public/_locales/<language>/messages.json`; add new keys to **every** language.

To add one, copy `en/messages.json` into a folder named after the
[locale code](https://developer.chrome.com/docs/extensions/reference/api/i18n#locales) and translate the `message`
values. `extName` and `extDescription` are the name and description in the stores.

## Conventions

- Biome formats and lints; run `bun run format` before committing. Single quotes, 120 columns, two spaces.
- No content scripts and no new permissions without a strong reason; the permission list is part of what users trust.
- Keep the Kodi protocol in `src/lib/kodi.ts` and test it. UI components should not build plugin URLs themselves.
- Error messages are keys in `messages.json` (`error_<code>`), so every new `KodiErrorCode` needs a message in every
  language.

## Writing documentation

The documentation is Markdown in `docs/`. `website/` builds it with [Astro Starlight](https://starlight.astro.build/)
and [@speicherstadt/docs](https://github.com/Speicherstadt/bausteine/tree/main/packages/docs), published at
[firsttris.github.io/chrome.sendtokodi](https://firsttris.github.io/chrome.sendtokodi/).

```bash
cd website
bun install
bun run dev                              # live preview
bun run build && bun run check:dist      # what CI checks, with bun run typecheck
```

- A new page needs a `description` in its front matter and an entry in `website/src/nav.ts`.
- The start page (`index.md`) and `overview.md` exist in English and German (`docs/de/`): change both in the same pull request.
- Links between pages are relative Markdown links (`setup.md#several-kodi-devices`), which work on GitHub and on the site.
- Screenshots live in `docs/` next to the pages.

## Screenshots

`screenshots/screenshots.spec.ts` takes the pictures of popup and options page (`docs/*.png`,
`store-assets/screenshots/`). The built pages run in Chromium with a stand-in for the extension API
(`screenshots/chrome-stub.ts`) and a faked Kodi.

```bash
bun run screenshots
```

After a change to the look, run **Update screenshots** (Actions → Run workflow,
`.github/workflows/screenshots.yml`) on the branch: it commits the pictures that changed. The banners in
`store-assets/banner/` are made by hand.
