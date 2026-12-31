/* What changes when the project moves: everything else reads it from here. */
export const SITE = 'https://rosace-mtg.com';
/* Folder the site is served from: "/", or "/rosace-website/" on GitHub Pages without the domain. */
export const BASE = `/${process.env.BASE_PATH ?? ''}/`.replace(/\/+/g, '/');
export const REPO = 'raphaelMrci/mtg-collection';
