/**
 * Where the site is served from. Vite sets BASE_URL from `base` in
 * vite.config.ts: "/website/" while the domain root shows the Coming Soon
 * page, "/" once the site moves to the root (build with BASE_PATH=/).
 */
export const BASE = import.meta.env.BASE_URL; // always ends in "/"

/** React Router basename: BASE without its trailing slash ("" at the root). */
export const BASENAME = BASE.replace(/\/$/, '');

/** URL of a file in public/: asset('video/film.mp4') → "/website/video/film.mp4". */
export const asset = (path: string) => BASE + path.replace(/^\//, '');

/** App path for a browser path: "/website/work" → "/work". */
export const appPath = (pathname: string) =>
  BASENAME && pathname.startsWith(BASENAME) ? pathname.slice(BASENAME.length) || '/' : pathname;
