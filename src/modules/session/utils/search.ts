import {
  createSearchIndex,
  searchClosest,
} from '@/common/utils/searchIndex.js';
import { createTransliterationSearchMap } from '@/common/utils/transliteration.js';

import { getSessions } from './data.js';
import { sessionSearchStore } from './searchStore.js';

const buildSessionSearchIndex = () =>
  createSearchIndex(createTransliterationSearchMap(Object.keys(getSessions())));

export const getSessionSearchIndex = () => {
  sessionSearchStore.index ??= buildSessionSearchIndex();
  return sessionSearchStore.index;
};

export const getClosestSession = (session: string): null | string =>
  searchClosest(getSessionSearchIndex(), session);
