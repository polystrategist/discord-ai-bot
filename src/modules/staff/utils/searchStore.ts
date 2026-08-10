import type { SearchIndex } from '@/common/utils/searchIndex.js';

export const staffSearchStore: { index: null | SearchIndex } = { index: null };

export const clearStaffSearchIndex = (): void => {
  staffSearchStore.index = null;
};
