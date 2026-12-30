import type { Nav } from '@speicherstadt/docs';

/**
 * The sidebar: file without .md, then its English and German name, also the title of a page without its own `title:`.
 * A new page in docs/ is added here.
 */
export const nav: Nav = [
  ['index', 'Start', 'Start'],
  ['overview', 'Overview', 'Übersicht'],
  {
    label: ['Users', 'Anwender'],
    items: [
      ['installation', 'Installation', 'Installation'],
      ['setup', 'Setup', 'Einrichtung'],
      ['usage', 'Usage', 'Benutzung'],
      ['troubleshooting', 'Troubleshooting', 'Fehlersuche'],
      ['privacy', 'Privacy & permissions', 'Datenschutz und Rechte'],
    ],
  },
  {
    label: ['Background', 'Hintergrund'],
    items: [
      ['how-it-works', 'How it works', 'So funktioniert es'],
      ['development', 'Development', 'Entwicklung'],
      ['releases', 'Releases', 'Releases'],
    ],
  },
];
