import { Room } from '@/types/chatRoom';

const MY_ROOMS_KEY = 'myRooms';
const PINNED_ROOMS_KEY = 'pinnedRooms';
const CUSTOM_ROOMS_KEY = 'customRooms';

export const chatRoomService = {
  // ===== MY ROOMS =====
  getMyRooms(): Room[] {
    try {
      return JSON.parse(
        localStorage.getItem(MY_ROOMS_KEY) || '[]',
      );
    } catch {
      return [];
    }
  },

  saveMyRooms(rooms: Room[]) {
    localStorage.setItem(
      MY_ROOMS_KEY,
      JSON.stringify(rooms),
    );
  },

  // ===== PINNED ROOMS =====
  getPinnedRooms(): string[] {
    try {
      return JSON.parse(
        localStorage.getItem(PINNED_ROOMS_KEY) || '[]',
      );
    } catch {
      return [];
    }
  },

  savePinnedRooms(roomIds: string[]) {
    localStorage.setItem(
      PINNED_ROOMS_KEY,
      JSON.stringify(roomIds),
    );
  },

  // ===== CUSTOM ROOMS =====
  getCustomRooms(): Room[] {
    try {
      return JSON.parse(
        localStorage.getItem(CUSTOM_ROOMS_KEY) || '[]',
      );
    } catch {
      return [];
    }
  },

  saveCustomRooms(rooms: Room[]) {
    localStorage.setItem(
      CUSTOM_ROOMS_KEY,
      JSON.stringify(rooms),
    );
  },

  addCustomRoom(room: Room) {
    const rooms = this.getCustomRooms();

    const updated = [...rooms, room];

    this.saveCustomRooms(updated);

    return updated;
  },

  removeCustomRoom(roomId: string) {
    const updated = this
      .getCustomRooms()
      .filter((room) => room.id !== roomId);

    this.saveCustomRooms(updated);

    return updated;
  },
};