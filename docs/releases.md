---
description: >-
  SendToKodi releases: a vX.Y.Z tag builds the GitHub release and uploads to the Chrome, Mozilla and Edge
  stores. Required secrets.
---

# Releases

A release is a tag `vX.Y.Z`, as in the other projects of [firsttris/workflows](https://github.com/firsttris/workflows).
Checks, builds, GitHub release and store uploads follow automatically.

## Continuous integration

**Check Build** (`.github/workflows/check_build.yml`) runs on every push to `master` and every pull request:

1. `bun run check` (Biome lint and format), `bun run typecheck`, `bun run test`
2. The Chrome build and the Firefox build, each packaged as `sendToKodi-<browser>-<version>.zip`
3. `web-ext lint` on the Firefox build, which is what Mozilla's review runs

- The packages are attached to the run as the `extension` artifact: load them to test a pull request.
- Draft pull requests don't build until *Ready for review*.
- Documentation-only changes (`*.md`, `docs/`) don't trigger it.

**Docs** (`.github/workflows/docs.yml`) builds and checks the documentation for pull requests that touch it and
publishes it from `master`.

## Making a release

1. *Actions → Bump version → Run workflow*, choose `patch`, `minor` or `major`. It raises the version in
   `package.json`, commits `Release vX.Y.Z`, tags and pushes. On a checkout: `bun run release:patch` (`:minor`,
   `:major`).
2. The tag starts **Release** (`.github/workflows/release.yml`): the checks and builds of *Check Build*, the GitHub
   release with notes and both packages, then the store uploads in parallel.
3. Each store then:
    - **Chrome Web Store**: a draft, which you submit for review in the developer dashboard.
    - **Mozilla Add-ons**: package and source archive; publishes after review.
    - **Microsoft Edge Add-ons**: package; publishes after review.

To submit an existing version again, run **Release** by hand on its tag and untick the other stores:

```bash
gh workflow run bump.yml -f bump=minor                        # new release, all stores
gh workflow run release.yml --ref v0.0.51 -f edge=false      # existing release, again without Edge
```

The shared workflows `github-release.yml` and `browser-extension-stores.yml` live in
[firsttris/workflows](https://github.com/firsttris/workflows).

## Secrets

The store uploads need these repository secrets:

| Store | Secrets | Where to get them |
|---|---|---|
| Chrome Web Store | `CHROME_EXTENSION_ID`, `CHROME_CLIENT_ID`, `CHROME_CLIENT_SECRET`, `CHROME_REFRESH_TOKEN` | [chrome-webstore-upload-keys](https://github.com/fregante/chrome-webstore-upload-keys). The publisher ID is not secret: the shared workflow sets it. |
| Mozilla Add-ons | `AMO_JWT_ISSUER`, `AMO_JWT_SECRET` | [API keys](https://addons.mozilla.org/developers/addon/api/key/) |
| Microsoft Edge Add-ons | `EDGE_PRODUCT_ID`, `EDGE_CLIENT_ID`, `EDGE_API_KEY` | [Publish API](https://partner.microsoft.com/dashboard/microsoftedge/publishapi) |

## Store listings

`store-assets/` holds the description (`webstore-description.txt`), the banners in the Chrome Web Store sizes and the
screenshots. The listings link to [PRIVACY.md](https://github.com/firsttris/chrome.sendtokodi/blob/master/PRIVACY.md)
as privacy policy.
