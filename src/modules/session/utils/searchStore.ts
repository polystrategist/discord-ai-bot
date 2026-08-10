import type { SearchIndex } from '@/common/utils/searchIndex.js';

export const sessionSearchStore: { index: null | SearchIndex } = {
  index: null,
};

export const clearSessionSearchIndex = (): void => {
  sessionSearchStore.index = null;
};
