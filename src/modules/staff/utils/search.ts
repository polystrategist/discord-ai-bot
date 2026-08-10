import {
  createSearchIndex,
  searchClosest,
} from '@/common/utils/searchIndex.js';
import { createTransliterationSearchMap } from '@/common/utils/transliteration.js';

import { getStaff } from './data.js';
import { staffSearchStore } from './searchStore.js';

const buildStaffSearchIndex = () =>
  createSearchIndex(
    createTransliterationSearchMap(getStaff().map(({ name }) => name)),
  );

export const getStaffSearchIndex = () => {
  staffSearchStore.index ??= buildStaffSearchIndex();
  return staffSearchStore.index;
};

export const getClosestStaff = (professor: string): null | string =>
  searchClosest(getStaffSearchIndex(), professor);
