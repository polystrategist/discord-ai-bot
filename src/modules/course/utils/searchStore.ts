import type { SearchIndex } from '@/common/utils/searchIndex.js';

export const courseSearchStore: { index: null | SearchIndex } = { index: null };

export const clearCourseSearchIndex = (): void => {
  courseSearchStore.index = null;
};
