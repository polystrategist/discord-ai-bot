import type { SearchIndex } from '@/common/utils/searchIndex.js';

export const roomSearchStore: { index: null | SearchIndex } = { index: null };

export const clearRoomSearchIndex = (): void => {
  roomSearchStore.index = null;
};
