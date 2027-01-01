import { useEffect, useRef } from 'react';
import { CLASS_BY_ID } from '../data/classes';
import type { StageId } from '../types/rotmg';

export type AppTab =
  | 'progression'
  | 'dungeons'
  | 'loot'
  | 'st-sets'
  | 'pets'
  | 'fame-quests'
  | 'enchants'
  | 'forge'
  | 'mechanics'
  | 'meta';

export interface UrlRouteState {
  tab: AppTab;
  classId?: string;
  stageId?: StageId;
  rebuildMode?: boolean;
  query?: string;
  biome?: string;
  section?: string;
}

export const DEFAULT_CLASS_ID = 'archer';
export const DEFAULT_STAGE_ID: StageId = 'starter';

export const VALID_STAGE_IDS: readonly StageId[] = [
  'starter',
  'early',
  'early-mid',
  'mid',
  'late',
  'endgame',
] as const;

const VALID_STAGE_SET: ReadonlySet<string> = new Set<StageId>(VALID_STAGE_IDS);

export function isValidClassId(value: string | undefined): value is string {
  return (
    typeof value === 'string' &&
    Object.prototype.hasOwnProperty.call(CLASS_BY_ID, value)
  );
}

export function isValidStageId(value: string | undefined): value is StageId {
  return typeof value === 'string' && VALID_STAGE_SET.has(value);
}

function normalizeClassId(value: string | undefined): string {
  if (!value) return DEFAULT_CLASS_ID;
  const candidate = value.trim().toLowerCase();
  return isValidClassId(candidate) ? candidate : DEFAULT_CLASS_ID;
}

function normalizeStageId(value: string | undefined): StageId {
  if (!value) return DEFAULT_STAGE_ID;
  const candidate = value.trim().toLowerCase();
  return isValidStageId(candidate) ? candidate : DEFAULT_STAGE_ID;
}

function safeDecode(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function readTrimmedParam(
  params: URLSearchParams,
  key: string,
): string | undefined {
  const raw = params.get(key);
  if (raw === null) return undefined;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

/**
 * Parses a URL hash (e.g. `#/class/archer/endgame`, `#/dungeons?q=O3&biome=veteran`)
 * into a validated `UrlRouteState`. Returns `null` for empty or unrecognized hashes.
 * Malformed class or stage IDs safely fall back to defaults without throwing.
 */
export function parseUrlHash(hash: string): UrlRouteState | null {
  if (!hash) return null;

  const withoutHash = hash.trim().replace(/^#/, '');
  if (!withoutHash || withoutHash === '/') return null;

  const queryIndex = withoutHash.indexOf('?');
  const rawPath =
    queryIndex === -1 ? withoutHash : withoutHash.slice(0, queryIndex);
  const rawQuery =
    queryIndex === -1 ? '' : withoutHash.slice(queryIndex + 1);

  const segments = rawPath
    .split('/')
    .map((segment) => segment.trim())
    .filter((segment) => segment.length > 0);

  if (segments.length === 0) return null;

  const root = safeDecode(segments[0]).toLowerCase();
  const params = new URLSearchParams(rawQuery);
  const query = readTrimmedParam(params, 'q');

  switch (root) {
    case 'class':
    case 'progression': {
      const rawClassId = segments[1] ? safeDecode(segments[1]) : undefined;
      const classId = normalizeClassId(rawClassId);
      const rawThird = segments[2]
        ? safeDecode(segments[2]).trim().toLowerCase()
        : undefined;

      if (rawThird === 'rebuild') {
        return {
          tab: 'progression',
          classId,
          rebuildMode: true,
        };
      }

      const stageId = normalizeStageId(rawThird);
      return {
        tab: 'progression',
        classId,
        stageId,
        rebuildMode: false,
      };
    }

    case 'dungeons': {
      const biome = readTrimmedParam(params, 'biome');
      const route: UrlRouteState = { tab: 'dungeons' };
      if (query) route.query = query;
      if (biome) route.biome = biome;
      return route;
    }

    case 'loot': {
      const route: UrlRouteState = { tab: 'loot' };
      if (query) route.query = query;
      return route;
    }

    case 'st-sets': {
      const route: UrlRouteState = { tab: 'st-sets' };
      if (query) route.query = query;
      return route;
    }

    case 'pets':
      return { tab: 'pets' };

    case 'fame-quests':
    case 'fame': {
      const route: UrlRouteState = { tab: 'fame-quests' };
      if (query) route.query = query;
      return route;
    }

    case 'enchants': {
      const route: UrlRouteState = { tab: 'enchants' };
      if (query) route.query = query;
      return route;
    }

    case 'forge': {
      const route: UrlRouteState = { tab: 'forge' };
      if (query) route.query = query;
      return route;
    }

    case 'mechanics': {
      const section = readTrimmedParam(params, 'section');
      if (section?.toLowerCase() === 'forge') {
        const route: UrlRouteState = { tab: 'forge' };
        if (query) route.query = query;
        return route;
      }
      const route: UrlRouteState = { tab: 'mechanics' };
      if (section) route.section = section;
      if (query) route.query = query;
      return route;
    }

    case 'meta':
      return { tab: 'meta' };

    default:
      return null;
  }
}

/**
 * Serializes a `UrlRouteState` into a clean, canonical hash URL string.
 */
export function buildUrlHash(state: UrlRouteState): string {
  const params = new URLSearchParams();
  const query = state.query?.trim();
  const biome = state.biome?.trim();
  const section = state.section?.trim();

  const withQuery = (basePath: string): string => {
    const serialized = params.toString();
    return serialized ? `${basePath}?${serialized}` : basePath;
  };

  switch (state.tab) {
    case 'progression': {
      const classId = normalizeClassId(state.classId);
      if (state.rebuildMode) {
        return `#/class/${classId}/rebuild`;
      }
      const stageId = normalizeStageId(state.stageId);
      return `#/class/${classId}/${stageId}`;
    }

    case 'dungeons': {
      if (query) params.set('q', query);
      if (biome) params.set('biome', biome);
      return withQuery('#/dungeons');
    }

    case 'loot': {
      if (query) params.set('q', query);
      return withQuery('#/loot');
    }

    case 'st-sets': {
      if (query) params.set('q', query);
      return withQuery('#/st-sets');
    }

    case 'pets':
      return '#/pets';

    case 'fame-quests': {
      if (query) params.set('q', query);
      return withQuery('#/fame-quests');
    }

    case 'enchants': {
      if (query) params.set('q', query);
      return withQuery('#/enchants');
    }

    case 'forge': {
      if (query) params.set('q', query);
      return withQuery('#/forge');
    }

    case 'mechanics': {
      if (section) params.set('section', section);
      if (query) params.set('q', query);
      return withQuery('#/mechanics');
    }

    case 'meta':
      return '#/meta';
  }
}

/**
 * Reads and parses the current `window.location.hash` safely (SSR-safe).
 */
export function readUrlHash(): UrlRouteState | null {
  if (typeof window === 'undefined') return null;
  return parseUrlHash(window.location.hash);
}

// Shared synchronization state so programmatic writes never echo back into listeners.
let lastRequestedHash: string | null = null;
let syncedHash: string | null = null;
let suppressCount = 0;

/**
 * Programmatically updates the browser URL hash without triggering duplicate
 * listener callbacks or infinite re-render loops.
 *
 * - `'push'` (default): adds a browser history entry (Back/Forward navigates here).
 * - `'replace'`: updates the current history entry in place (ideal for search input
 *   sync or initial canonicalization).
 */
export function writeUrlHash(
  state: UrlRouteState,
  mode: 'push' | 'replace' = 'push',
): string {
  const nextHash = buildUrlHash(state);
  if (typeof window === 'undefined') return nextHash;

  const currentHash = window.location.hash;
  if (
    currentHash === nextHash ||
    (lastRequestedHash === nextHash && currentHash === syncedHash)
  ) {
    lastRequestedHash = nextHash;
    syncedHash = currentHash;
    return nextHash;
  }

  lastRequestedHash = nextHash;
  suppressCount += 1;

  try {
    if (mode === 'replace') {
      window.history.replaceState(null, '', nextHash);
    } else {
      window.history.pushState(null, '', nextHash);
    }
    syncedHash = window.location.hash;
    suppressCount = Math.max(0, suppressCount - 1);
  } catch {
    // Fallback for restricted/opaque origins where History API may throw
    try {
      if (mode === 'replace') {
        window.location.replace(nextHash);
      } else {
        window.location.hash = nextHash;
      }
      syncedHash = window.location.hash;
    } finally {
      window.setTimeout(() => {
        suppressCount = Math.max(0, suppressCount - 1);
      }, 0);
    }
  }

  return nextHash;
}

/**
 * Subscribes to browser hash navigation (`hashchange` and `popstate` for Back/Forward)
 * while ignoring programmatic `writeUrlHash` updates and duplicate event pairs.
 */
export function useUrlHashListener(
  onHashRoute: (route: UrlRouteState) => void,
): void {
  const onHashRouteRef = useRef(onHashRoute);
  const suppressRef = useRef(false);

  useEffect(() => {
    onHashRouteRef.current = onHashRoute;
  }, [onHashRoute]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (syncedHash === null) {
      syncedHash = window.location.hash;
    }

    const handleHashNavigation = () => {
      const currentHash = window.location.hash;

      if (suppressRef.current || suppressCount > 0) {
        syncedHash = currentHash;
        return;
      }

      if (currentHash === syncedHash) {
        return;
      }

      syncedHash = currentHash;
      lastRequestedHash = null;

      const trimmed = currentHash.trim();
      let route = parseUrlHash(trimmed);

      // Navigating Back to the bare root URL restores the default class route
      if (!route && (trimmed === '' || trimmed === '#' || trimmed === '#/')) {
        route = {
          tab: 'progression',
          classId: DEFAULT_CLASS_ID,
          stageId: DEFAULT_STAGE_ID,
          rebuildMode: false,
        };
      }

      if (!route) return;

      suppressRef.current = true;
      try {
        onHashRouteRef.current(route);
      } finally {
        suppressRef.current = false;
      }
    };

    window.addEventListener('hashchange', handleHashNavigation);
    window.addEventListener('popstate', handleHashNavigation);

    return () => {
      window.removeEventListener('hashchange', handleHashNavigation);
      window.removeEventListener('popstate', handleHashNavigation);
    };
  }, []);
}
