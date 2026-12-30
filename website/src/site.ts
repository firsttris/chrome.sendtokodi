/** What the website says about itself, for astro.config.ts, the content collection and the check. */
export const SITE = 'https://firsttris.github.io/chrome.sendtokodi';
export const REPO = 'https://github.com/firsttris/chrome.sendtokodi';

export const STORES = {
  chrome: 'https://chrome.google.com/webstore/detail/sendtokodi/gbcpfpcacakaadapjcdchbdmdnfbnbaf',
  firefox: 'https://addons.mozilla.org/firefox/addon/sendtokodi/',
  edge: 'https://microsoftedge.microsoft.com/addons/detail/sendtokodi/cfaaejdnkempodfadjkjfblimmakeaij',
};

export const LANGUAGES = { en: 'English', de: 'Deutsch' };

export const DESCRIPTION =
  'SendToKodi is a browser extension for Chrome, Firefox and Edge that sends videos from YouTube, Twitch, Vimeo and 1000+ other websites to Kodi with one click. Play or queue the current tab, use the context menu or a keyboard shortcut, manage several Kodi devices. No tracking, no server in between.';

const TEXTS = {
  en: {
    home: `${SITE}/`,
    description: DESCRIPTION,
    install: `${SITE}/installation.html`,
    help: `${SITE}/overview.html`,
    features: [
      'Play the current tab on Kodi with one click',
      'Add videos to the Kodi queue',
      'Context menu: Play on Kodi',
      'Keyboard shortcuts',
      'Several Kodi devices',
      'No tracking',
    ],
  },
  de: {
    home: `${SITE}/de/`,
    description:
      'SendToKodi ist eine Erweiterung für Chrome, Firefox und Edge, die Videos von YouTube, Twitch, Vimeo und über 1000 weiteren Websites mit einem Klick an Kodi schickt. Ohne Tracking, ohne Server dazwischen.',
    install: `${SITE}/installation.html`,
    help: `${SITE}/de/overview.html`,
    features: [
      'Den aktuellen Tab mit einem Klick auf Kodi abspielen',
      'Videos in die Kodi-Warteschlange stellen',
      'Kontextmenü: Auf Kodi abspielen',
      'Tastenkürzel',
      'Mehrere Kodi-Geräte',
      'Kein Tracking',
    ],
  },
};

const graph = (lang: keyof typeof TEXTS) => {
  const { home, description, install, help, features } = TEXTS[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${home}#website`, name: 'SendToKodi', url: home, inLanguage: lang, description },
      {
        '@type': 'SoftwareApplication',
        '@id': `${home}#software`,
        name: 'SendToKodi',
        url: home,
        description,
        applicationCategory: 'BrowserApplication',
        operatingSystem: 'Chrome, Firefox, Edge',
        inLanguage: lang,
        isAccessibleForFree: true,
        license: 'https://opensource.org/licenses/MIT',
        image: `${SITE}/social-preview.png`,
        downloadUrl: STORES.chrome,
        installUrl: install,
        softwareHelp: help,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        featureList: features,
        sameAs: [REPO],
      },
    ],
  };
};

/** Search engines read the start page as the website of a free application (schema.org) */
export const structuredData = { en: graph('en'), de: graph('de') };
