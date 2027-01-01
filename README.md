# rosace-mtg.com

The website of [Rosace](https://github.com/Rosace-MTG/rosace): a home page and the user guide, in French and English. Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

    npm ci
    npm run dev       # http://localhost:4321
    npm run build     # writes dist/
    npm run check     # after a build: no broken link

Requires Node 22.23.4 or later.

| Where                                              | What                                                                             |
| -------------------------------------------------- | -------------------------------------------------------------------------------- |
| `src/i18n.mjs`                                     | Texts of the home page, in both languages                                        |
| `src/components/Home.astro`, `src/styles/home.css` | The home page                                                                    |
| `src/content/docs/docs/`                           | The guide in French; `src/content/docs/en/docs/` holds the same files in English |
| `src/assets/app/`                                  | Screenshots of the app, in both languages                                        |
| `src/demos/`, `src/components/demos/`              | The demos of the home page; `src/demos/text.mjs` holds their texts               |
| `src/demos/motion.js`, `src/styles/motion.css`     | What moves with the scroll; off for those who ask for less motion                |
| `src/data/cards.json`, `src/assets/cards/`         | Their cards: names, places, prices of 31 December 2026, pictures from Scryfall   |
| `src/lib/glass.js`                                 | Stained glass, from `app/public/glass.js` in the app; its rose can be animated   |
| `src/lib/qr.js`                                    | QR codes, copied from `app/public/qr.js` in the app                              |
| `src/head.ts`                                      | Sends languages the guide does not have to English, like the home page           |
| `src/site.mjs`                                     | Address of the site and repository of the app                                    |

A new page of the guide goes in both languages under the same file name, and in the `sidebar` of `astro.config.mjs`. Its title and description name Magic or Rosace, since search results show them out of context: 60 characters at most with “ | Rosace”, and 155.

The download buttons link to the installers of the latest release, read from GitHub during the build. The site is rebuilt every night to follow new releases.

## Publishing (once)

Pushing to `main` publishes the site on GitHub Pages.

1. Settings > Pages > Source: **GitHub Actions**.
2. Settings > Pages > Custom domain: `rosace-mtg.com`, then "Enforce HTTPS" once the certificate is ready. Then run the "Site" workflow again: without the domain, the site is served from a folder (`/rosace-website/`), and it is built for one or the other.
3. At the registrar, point the domain to GitHub: [records to create](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
