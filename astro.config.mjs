import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { BASE, REPO, SITE } from './src/site.mjs';

const page = (slug, fr, en) => ({ slug: 'docs/' + slug, label: fr, translations: { en } });

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  redirects: { '/docs/': `${BASE}docs/start/`, '/en/docs/': `${BASE}en/docs/start/` },
  integrations: [
    starlight({
      title: 'Rosace',
      logo: { light: './src/assets/mark.svg', dark: './src/assets/mark-dark.svg', alt: '' },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: { root: { label: 'Français', lang: 'fr' }, en: { label: 'English', lang: 'en' } },
      social: [{ icon: 'github', label: 'GitHub', href: `https://github.com/${REPO}` }],
      routeMiddleware: './src/head.ts',
      customCss: ['./src/styles/fonts.css', './src/styles/docs.css'],
      components: { Footer: './src/components/DocsFooter.astro' },
      head: [{ tag: 'meta', attrs: { property: 'og:image', content: `${SITE}/og.png` } }],
      sidebar: [
        {
          label: 'Commencer',
          translations: { en: 'Start here' },
          items: [
            page('start', 'Premiers pas', 'First steps'),
            page('installation', 'Installer Rosace', 'Install Rosace'),
            page('import', 'Importer sa collection', 'Import your collection'),
          ],
        },
        {
          label: 'Au quotidien',
          translations: { en: 'Day to day' },
          items: [
            page('locations', 'Ranger et prêter', 'Store and lend'),
            page('search', 'Chercher une carte', 'Search for a card'),
            page('decks', 'Construire un deck', 'Build a deck'),
            page('suggestions', 'Suggestions et combos', 'Suggestions and combos'),
            page('shopping', 'Acheter ce qui manque', 'Buy what is missing'),
            page('prices', 'Suivre les prix', 'Follow prices'),
            page('phone', 'Sur le téléphone', 'On your phone'),
          ],
        },
        {
          label: 'En savoir plus',
          translations: { en: 'Good to know' },
          items: [
            page('data', 'Données et vie privée', 'Data and privacy'),
            page('shortcuts', 'Raccourcis clavier', 'Keyboard shortcuts'),
            page('faq', 'Questions fréquentes', 'Common questions'),
          ],
        },
      ],
    }),
  ],
});
