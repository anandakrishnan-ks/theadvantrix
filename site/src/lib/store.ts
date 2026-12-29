import { useSyncExternalStore } from 'react';

/** Minimal external store (no dependency) — components subscribe to slices. */
function createStore<T extends object>(initial: T) {
  let state = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => state,
    set: (patch: Partial<T>) => {
      const next = { ...state, ...patch };
      if (Object.keys(patch).every((k) => Object.is(state[k as keyof T], next[k as keyof T]))) return;
      state = next;
      listeners.forEach((l) => l());
    },
    subscribe: (l: () => void) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
}

export interface AppState {
  /** Preloader finished: hero entrance can play. */
  introDone: boolean;
  menuOpen: boolean;
  filmOpen: boolean;
  transitioning: boolean;
  /** Active home section for the header indicator. */
  section: { index: string; label: string } | null;
}

export const appStore = createStore<AppState>({
  introDone: false,
  menuOpen: false,
  filmOpen: false,
  transitioning: false,
  section: null,
});

export function useApp<S>(selector: (s: AppState) => S): S {
  return useSyncExternalStore(
    appStore.subscribe,
    () => selector(appStore.get()),
    () => selector(appStore.get()),
  );
}

/** Resolve once the preloader has finished (immediately if it already has). */
export const whenIntroDone = () =>
  new Promise<void>((resolve) => {
    if (appStore.get().introDone) return resolve();
    const off = appStore.subscribe(() => {
      if (appStore.get().introDone) {
        off();
        resolve();
      }
    });
  });

/** Resolve when the page is visible: preloader finished and no page transition covering it. */
export const whenPageReady = () =>
  new Promise<void>((resolve) => {
    const ok = () => appStore.get().introDone && !appStore.get().transitioning;
    if (ok()) return resolve();
    const off = appStore.subscribe(() => {
      if (ok()) {
        off();
        resolve();
      }
    });
  });
