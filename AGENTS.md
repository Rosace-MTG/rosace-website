# Handover: Rosace

State on 1 January 2027. Written for a new session with no memory of the earlier ones. Update it when a fact below changes.

`README.md` says how to run and publish the site; this file says why things are the way they are, what is open and what comes next.

## Goal

**Rosace** is a free desktop app (Windows, macOS) that manages a Magic: The Gathering collection: where each card is stored, what it is worth, which decks it can complete. The project has two repositories in the GitHub organization `Rosace-MTG`:

| Repository                  | What                                                             | State                                                                |
| --------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------- |
| `Rosace-MTG/rosace-website` | This one: showcase and user guide, French and English            | Live on https://rosace-mtg.com, `main` at `2fab370` before this file |
| `Rosace-MTG/rosace`         | The app. Was `raphaelMrci/mtg-collection` until 31 December 2026 | 3.3.0 released on 31 December 2026 (pull request 18), none open      |

The current work is the **home page**. The owner asked, in this order, for:

1. a showcase and documentation website in its own repository;
2. a drastic improvement with the `frontend-design` skill: relevant demos, smooth and animated where it makes sense, polished;
3. more motion design on the showcase page.

All three are delivered and online. The owner has not reacted to the third yet. The open question put to them: **is the trip through the rose window the right length, or should it be shorter?**

## Working with the owner

- They write in French and are answered in French, with "tu".
- The app had no users when it moved to the organization: no precaution was wanted for existing installs or updates.
- A pull request is opened only when they ask for one. So far the site has been pushed straight to `main`, which publishes it.
- They did the GitHub migration themselves, and handle the domain and GitHub settings.
- The repositories are public: no personal details, no secrets.

## Decisions

### Site

- **Astro 7 + Starlight.** The home page is hand-made; the guide uses Starlight, its search (Pagefind) included.
- **French at the root, English under `/en/`.** Every text exists in both: `src/i18n.mjs` (home), `src/demos/text.mjs` (demos), `src/content/docs/docs/` and `src/content/docs/en/docs/` (guide, same file names).
- **No third-party request, no tracking.** Fonts are self-hosted (Grenze Gotisch 600 for titles, Hanken Grotesk for text). Card pictures are in the repository.
- **Two possible addresses.** GitHub Pages serves the site from `/rosace-website/` without the custom domain and from `/` with it. The workflow passes `BASE_PATH`. Links of the guide are relative; links in components go through `BASE`. This comes from a real failure: the first version was online without its CSS. `npm run check` fails on links that leave the base folder.
- **Download buttons** are filled in during the build from the latest release (`src/lib/release.mjs`), and a nightly build follows new releases.
- **Code**: vanilla ES modules, no runtime dependency, short English comments, Prettier 3 with `.prettierrc` (Prettier is not in `package.json`; use `npx prettier`).

### Design

- **The page is one tall stained glass window**: slanted panes of color held by dark lead. Milk glass (`--milk`) is for actions, amber (`--amber`) for prices, as in the app.
- **One story carries the motion**: "Where did that card go?" The camera goes through the rose window, the card at its heart turns over and falls into the red box ("In the red box."), and the search finds it there. New motion should serve this story or the glass, not be added for its own sake.
- **The demos do what the app does**, with real cards. Do not show something the app cannot do.
- **Card pictures are shown whole**, never cropped or recolored, and the footer and the worth demo give their credits and the date of the prices.

### Motion (`src/demos/motion.js`, `src/styles/motion.css`)

- A script at the top of `src/layouts/Page.astro` puts the class `moves` on `<html>`, only if the visitor accepts motion and the window is at least 620 px high. **Without that class everything is in its final place**: it covers reduced motion, low screens and no JavaScript. Any new motion has to keep that true.
- Scroll effects run in one `requestAnimationFrame` loop in `motion.js`, which stops when nothing moves. CSS scroll timelines are only used for the sunbeam, because not every browser has them.
- The smoothing depends on elapsed time, not on the number of images per second.
- The first screen is `position: sticky` inside `.stage`, which is `290svh` high. **That height sets the length of the trip.**
- The rose is six layers (`rings()` in `src/lib/glass.js`). Each is drawn larger than needed (`RINGS`, `--m`), otherwise it is pixelated when the camera gets close.
- `motion.js` sends a `landed` event when the card falls; `find.js` then types its search. `build.js` sends a `deck` event with the cards to buy; `buy.js` adds them to the shopping list.
- Places in the page are measured with `offsetTop` (`topOf`), which ignores transforms.

### App, in short

- Its own README and `tests/README.md` are the reference. Vanilla ES modules, no runtime dependency, texts keyed by their French version, one rule above all: nothing creates or loses a card by accident.
- **Do not change** the package `name` (`collection-magic`), `appId`, the data folder `Collection Magic`, the updater's `APP_NAME`, the backup marker or the `COLLECTION_MAGIC_*` variables: they predate the name Rosace and hold existing data together. Avoid touching `desktop/`: such a change cannot go through the in-app update.
- Merging a pull request that changes the app into `main` publishes a release. Labels choose the number: none is minor, `patch` or `bug`, `major`, `no-release`.
- The repository to update from is written in the installer when it is built, from `GITHUB_REPOSITORY`.

## Files

### Where things are

| File                                              | Role                                                                                                                |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `src/components/Home.astro`                       | The home page; also embeds the cards and texts of the demos as JSON (`#cards`)                                      |
| `src/components/Lit.astro`                        | A title whose letters light up; plain text for screen readers                                                       |
| `src/components/Shards.astro`                     | The pieces of glass of a pane and the lead between them                                                             |
| `src/components/demos/*.astro` + `src/demos/*.js` | Six demos: `find`, `build`, `buy`, `worth`, `start` (import), `phone`                                               |
| `src/demos/kit.js`                                | Shared helpers: `whenSeen`, `entrance`, `tween`, `count`, `flip`, `fly`, `burst`, `face`                            |
| `src/demos/rose.js`                               | Color buttons of the first screen, light on the floor, download button per system                                   |
| `src/demos/motion.js`                             | Everything driven by the scroll                                                                                     |
| `src/styles/home.css`, `demos.css`, `motion.css`  | The page, the demos, the staging                                                                                    |
| `src/data/cards.json`, `src/assets/cards/`        | 61 cards: names, place, price of 31 December 2026, picture                                                          |
| `src/lib/glass.js`, `src/lib/qr.js`               | From the app. `glass.js` has since diverged (rings, build animation, `light()`): do not overwrite it with the app's |
| `src/site.mjs`                                    | Address of the site (`SITE`), base folder (`BASE`), repository of the app (`REPO`)                                  |

### What changed, by commit

| Commit    | What                                                                                                                                                                                                      |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `5daf1f8` | The whole site: home page, guide, workflow                                                                                                                                                                |
| `aa9ac7e` | `BASE_PATH`, relative links, stricter link check (fix for the missing CSS)                                                                                                                                |
| `e785231` | Demos in place of most screenshots: `src/demos/`, `src/components/demos/`, `src/data/`, `src/assets/cards/`, `demos.css`, `qr.js`; `Home.astro`, `i18n.mjs`, `glass.js`, `home.css` and the README edited |
| `2fab370` | Staging: `motion.js`, `motion.css`, `Lit.astro`, `Shards.astro` added; `Home.astro`, `Page.astro`, `glass.js`, `home.css`, and the `build`, `buy`, `find`, `kit`, `phone` and `rose` scripts edited       |

In the app, the last work is release 3.3.0: QR code to open the app on a phone, combined color filters, shopping list, loans, price history, quick find.

## Verified, and not

Checked in Chromium on 31 December 2026, locally and then online in both languages: every demo, the landing of the card, scrolling back up, links to `#phone` and `#get`, widths from 320 to 1920 px, no JavaScript error, no failed request. axe found no violation on the two home pages with reduced motion.

**Not checked**: Safari, Firefox, a real phone, a real graphics card. Smoothness has therefore never been judged on real hardware. In the app: scanning the QR code with a real phone, and the installed 3.3.0.

## Known problems

Nothing blocks the work. Open points, checked on 1 January 2027:

1. **The site still uses the old name of the app repository.** `REPO` in `src/site.mjs` is `raphaelMrci/mtg-collection`, and so are links in `README.md`, `faq.md` and `legal.md` (both languages). They work only through GitHub's redirect, which ends if a repository with the old name is created again.
2. **`https://www.rosace-mtg.com` shows a certificate warning**: its certificate does not cover `www`. Plain `http://www` redirects correctly. The owner has to fix it in the Pages settings.
3. **`rosace-mtg.fr` and `rosace-mtg.net` do not answer over HTTPS** from the work environment. Whether they should redirect is the owner's call, at the registrar.
4. **GitHub Pages is also on for `Rosace-MTG/rosace`**, and its homepage field is `https://rosace-mtg.github.io/rosace/`. Probably left over from the domain set-up; ask before changing it.
5. **The browser tests of the home page are not in the repository.** They were throwaway scripts in a temporary folder. CI only builds and checks links, so a broken demo would be published.
6. **The prices of the demos are frozen** at 31 December 2026, and dated as such on the page.
7. **Eight files are not formatted**: `src/styles/motion.css` and, in `src/demos/`, `build`, `buy`, `find`, `kit`, `motion`, `phone` and `rose`. `npx prettier --write` fixes them; nothing else is wrong with them.

Traps already met:

- Chromium left the shopping list unpainted when it was hidden with `visibility` inside a layer moving in 3D. Entrances use `opacity`, and `will-change` is only set while a demo moves.
- Screenshots taken in the middle of a wheel scroll show the first screen shifted by one step. It is an artefact of the capture; a screencast shows it correctly.
- In `glass.js`, `random('rose' + k)` decides the tints. Drawing other numbers from it changes every color at the first click: use another generator, as `way` does.
- Scryfall refuses many small requests in a row. Use `/cards/collection`, one request per second, and keep the answers.

## Next steps

1. **Get the owner's answer on the length of the trip.** To shorten it, lower `height: 290svh` of `.moves .stage` in `src/styles/motion.css` (for example to `220svh`); the rest follows. Look at it again at 1440 x 900 and 390 x 844.
2. **Use the new repository name**: set `REPO` to `Rosace-MTG/rosace` in `src/site.mjs`, then replace the links listed by `git grep raphaelMrci`. Build, check, push.
3. **Ask the owner to try the page** in Safari and Firefox and on a phone, and fix what they report. Look first at the trip through the window and the falling card.
4. **Tell the owner how to cover `www`**: at the registrar, a single CNAME `www` to `rosace-mtg.github.io`; in the Pages settings, remove the custom domain, save, enter `rosace-mtg.com` again, then turn "Enforce HTTPS" back on. It can take an hour.
5. **Offer to add browser tests** for the demos to the repository and to the workflow (see "Verified" for what to cover).
6. **Ask about Pages on the app repository**, and offer to set its homepage to https://rosace-mtg.com.

Before each push:

    npm ci
    npm run build && npm run check
    BASE_PATH=/rosace-website/ npm run build && BASE_PATH=/rosace-website/ npm run check

Then wait for the "Site" workflow and open the live page in both languages.
