/* The latest release of the app, read from GitHub when the site is built.
   Without an answer, the buttons lead to the page of the latest release. */
import { REPO } from '../site.mjs';

const page = `https://github.com/${REPO}/releases/latest`;

async function read() {
  try {
    const token = process.env.GITHUB_TOKEN,
      res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json', ...(token && { Authorization: `Bearer ${token}` }) },
        signal: AbortSignal.timeout(10_000),
      });
    if (!res.ok) throw new Error('GitHub returned ' + res.status);
    const { tag_name, assets } = await res.json(),
      file = ext => {
        const a = assets.find(x => x.name.endsWith(ext));
        return a && { url: a.browser_download_url, size: Math.round(a.size / 1e6) };
      };
    return {
      version: tag_name.replace(/^v/, ''),
      page,
      win: file('.exe') ?? { url: page },
      mac: file('.dmg') ?? { url: page },
    };
  } catch (e) {
    console.warn('Latest release not found, linking to its page instead:', e.message);
    return { version: null, page, win: { url: page }, mac: { url: page } };
  }
}
let release;
export const latestRelease = () => (release ??= read());
