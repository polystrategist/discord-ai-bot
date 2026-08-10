import {
  createSearchIndex,
  searchClosest,
} from '@/common/utils/searchIndex.js';
import { createTransliterationSearchMapFromEntries } from '@/common/utils/transliteration.js';

import { getCourseNameVariants } from './data.js';
import { courseSearchStore } from './searchStore.js';

const buildCourseSearchIndex = () =>
  createSearchIndex(
    createTransliterationSearchMapFromEntries(getCourseNameVariants()),
  );

export const getCourseSearchIndex = () => {
  courseSearchStore.index ??= buildCourseSearchIndex();
  return courseSearchStore.index;
};

export const getClosestCourse = (course: string): null | string =>
  searchClosest(getCourseSearchIndex(), course);
