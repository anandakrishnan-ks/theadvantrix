/** True when `to` is the current page or one of its children (/work → /work/fair). */
export const isCurrent = (to: string, pathname: string) =>
  to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);
