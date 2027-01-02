import { lazy, type ComponentType } from 'react';

/**
 * Route → page-module loaders. The same loader feeds React.lazy and the
 * transition/hover preloading, so a page chunk is fetched while the wipe
 * covers the screen and never shows an empty fallback.
 */
const loaders = {
  services: () => import('@/pages/Services'),
  service: () => import('@/pages/ServicePage'),
  work: () => import('@/pages/Work'),
  project: () => import('@/pages/Project'),
  production: () => import('@/pages/Production'),
  about: () => import('@/pages/About'),
  contact: () => import('@/pages/Contact'),
  notFound: () => import('@/pages/NotFound'),
} satisfies Record<string, () => Promise<{ default: ComponentType<never> }>>;

export const Pages = {
  Services: lazy(loaders.services),
  ServicePage: lazy(loaders.service),
  Work: lazy(loaders.work),
  Project: lazy(loaders.project),
  Production: lazy(loaders.production),
  About: lazy(loaders.about),
  Contact: lazy(loaders.contact),
  NotFound: lazy(loaders.notFound),
};

const loaderFor = (path: string) => {
  const p = path.split(/[?#]/)[0];
  if (p === '/' || p === '') return null;
  if (p === '/services') return loaders.services;
  if (p.startsWith('/services/')) return loaders.service;
  if (p === '/work') return loaders.work;
  if (p.startsWith('/work/')) return loaders.project;
  if (p === '/production') return loaders.production;
  if (p === '/about') return loaders.about;
  if (p === '/contact') return loaders.contact;
  return loaders.notFound;
};

/** Fetch a page chunk ahead of navigation (safe to call repeatedly). */
export const preloadRoute = (path: string) => loaderFor(path)?.().catch(() => undefined) ?? Promise.resolve();
