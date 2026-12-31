// docs/ as a website at https://firsttris.github.io/chrome.sendtokodi/; most of it comes from
// @speicherstadt/docs (Speicherstadt/bausteine). .github/workflows/docs.yml publishes it.
import { docsConfig } from '@speicherstadt/docs';
import { defineConfig } from 'astro/config';
import { footer } from './src/footer.ts';
import { nav } from './src/nav.ts';
import { DESCRIPTION, LANGUAGES, REPO, SITE, structuredData } from './src/site.ts';

// The preview picture of a shared link (docs/social-preview.png)
const preview = [
  ['og:image:width', '1280'],
  ['og:image:height', '640'],
  ['og:image:alt', 'SendToKodi: send the video in your browser to Kodi with one click'],
] as const;

export default defineConfig(
  docsConfig({
    site: SITE,
    title: 'SendToKodi',
    description: DESCRIPTION,
    languages: LANGUAGES,
    // The blue of the icon, darkened on white so it is readable as text (5.1:1; 11:1 on black)
    accent: { light: '#0a759b', dark: '#5ccaf0', button: true },
    repo: REPO,
    nav,
    footer,
    // What the old site served from docs/
    files: ['*.png', 'assets/*.png'],
    pictures: ['banner.png', 'popup*.png', 'options.png'],
    previewImage: 'social-preview.png',
    structuredData,
    starlight: {
      logo: { src: '../docs/assets/icon.png' },
      // The default branch is master, the package assumes main
      editLink: { baseUrl: `${REPO}/edit/master/website/` },
      head: preview.map(([property, content]) => ({ tag: 'meta', attrs: { property, content } })),
      customCss: ['./src/styles/start.css'],
    },
  })
);
