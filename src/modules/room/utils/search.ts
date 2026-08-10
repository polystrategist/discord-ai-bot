import {
  createSearchIndex,
  searchClosest,
} from '@/common/utils/searchIndex.js';
import { createTransliterationSearchMap } from '@/common/utils/transliteration.js';

import { getRooms } from './data.js';
import { roomSearchStore } from './searchStore.js';

const buildRoomSearchIndex = () =>
  createSearchIndex(
    createTransliterationSearchMap(
      getRooms().map((room) => `${room.name} (${room.location})`),
    ),
  );

export const getRoomSearchIndex = () => {
  roomSearchStore.index ??= buildRoomSearchIndex();
  return roomSearchStore.index;
};

export const getClosestRoom = (room: string): null | string =>
  searchClosest(getRoomSearchIndex(), room);
