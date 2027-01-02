/**
 * Where the site is served from. Vite sets BASE_URL from `base` in
 * vite.config.ts: "/" (the domain root) unless built with BASE_PATH.
 */
export const BASE = import.meta.env.BASE_URL; // always ends in "/"

/** React Router basename: BASE without its trailing slash ("" at the root). */
export const BASENAME = BASE.replace(/\/$/, '');

/** URL of a file in public/: asset('video/film.mp4') → "/video/film.mp4". */
export const asset = (path: string) => BASE + path.replace(/^\//, '');

/** App path for a browser path: "/sub/work" → "/work" under a sub-folder base. */
export const appPath = (pathname: string) =>
  BASENAME && pathname.startsWith(BASENAME) ? pathname.slice(BASENAME.length) || '/' : pathname;
