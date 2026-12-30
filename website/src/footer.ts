import type { Footer } from '@speicherstadt/docs';
import { REPO, STORES } from './site.ts';

export const footer: Footer = {
  claim: {
    en: 'Send the video in your browser to Kodi.',
    de: 'Das Video aus dem Browser auf Kodi abspielen.',
  },
  columns: [
    {
      title: { en: 'Install', de: 'Installieren' },
      links: [
        { label: 'Chrome Web Store', href: STORES.chrome },
        { label: 'Mozilla Add-ons', href: STORES.firefox },
        { label: 'Microsoft Edge Add-ons', href: STORES.edge },
      ],
    },
    {
      title: { en: 'Project', de: 'Projekt' },
      links: [{ label: { en: 'Source code on GitHub', de: 'Quellcode auf GitHub' }, href: REPO }],
    },
  ],
  legal: {
    text: { en: 'MIT License', de: 'MIT-Lizenz' },
    links: [],
    note: {
      en: 'Kodi is a trademark of the XBMC Foundation. Chrome, Firefox and Edge are trademarks of their owners. This project is not affiliated with any of them.',
      de: 'Kodi ist eine Marke der XBMC Foundation. Chrome, Firefox und Edge sind Marken ihrer Inhaber. Dieses Projekt ist mit keinem von ihnen verbunden.',
    },
  },
};
