import {
  loadJsonResource,
  schedulePeriodicReload,
} from '@/common/utils/data.js';
import { type Room, RoomSchema } from '@/modules/room/schemas/Room.js';

import { clearRoomSearchIndex } from './searchStore.js';

const state: { rooms: Room[] } = {
  rooms: [],
};

export const reloadRooms = async () => {
  await loadJsonResource({
    label: 'rooms',
    onLoaded: (data: Room[]) => {
      state.rooms = data;
      clearRoomSearchIndex();
    },
    resource: 'rooms.json',
    schema: RoomSchema.array(),
  });
};

export const startPeriodicReload = () => {
  schedulePeriodicReload({ label: 'rooms', reload: reloadRooms });
};

export const getRooms = (): Room[] => state.rooms;
