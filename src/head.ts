/* The guide, like the home page, sends languages it does not have to English. */
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware(({ locals }) => {
  const { head } = locals.starlightRoute,
    link = (lang: string) => head.find(x => x.tag === 'link' && x.attrs?.hreflang === lang)?.attrs,
    other = link('x-default'),
    en = link('en');
  if (other && en) other.href = en.href;
});
