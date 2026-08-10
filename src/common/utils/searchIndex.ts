import Fuse from 'fuse.js';

const FUSE_OPTIONS = {
  includeScore: true,
  threshold: 0.4,
} as const;

export type SearchIndex = {
  entries: Array<[string, string]>;
  fuse: Fuse<string>;
  map: TransliterationMap;
};

export type TransliterationMap = Record<string, string>;

export const createSearchIndex = (map: TransliterationMap): SearchIndex => ({
  entries: Object.entries(map),
  fuse: new Fuse(Object.keys(map), FUSE_OPTIONS),
  map,
});

export const searchClosest = (
  index: SearchIndex,
  query: string,
): null | string => {
  const result = index.fuse.search(query);

  if (result.length === 0) {
    return null;
  }

  const closestKey = result[0]?.item;

  if (closestKey === undefined) {
    return null;
  }

  return index.map[closestKey] ?? null;
};
