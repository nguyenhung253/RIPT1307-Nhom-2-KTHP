import request from '../request';

const MY_ROOMS_KEY = 'myRooms';
const PINNED_ROOMS_KEY = 'pinnedRooms';
const CUSTOM_ROOMS_KEY = 'customRooms';

export const chatRoomService = {
  // ===== API METHODS =====
  async getRoomsApi(viewMode?: 'discover' | 'myrooms'): Promise<any[]> {
    const params = viewMode ? { viewMode } : {};
    return request.get('/chat/rooms', { params });
  },

  async createRoomApi(name: string, type: 'GROUP' = 'GROUP'): Promise<any> {
    return request.post('/chat/rooms', { name, type });
  },

  async joinRoomApi(roomId: string): Promise<any> {
    return request.post(`/chat/rooms/${roomId}/join`);
  },

  async leaveRoomApi(roomId: string): Promise<any> {
    return request.delete(`/chat/rooms/${roomId}/leave`);
  },

  async getRoomMessagesApi(roomId: string): Promise<any[]> {
    return request.get(`/chat/rooms/${roomId}/messages`);
  },

  // ===== MY ROOMS =====
  getMyRooms(): ChatRoom.Room[] {
    try {
      return JSON.parse(localStorage.getItem(MY_ROOMS_KEY) || '[]');
    } catch {
      return [];
    }
  },

  saveMyRooms(rooms: ChatRoom.Room[]) {
    localStorage.setItem(MY_ROOMS_KEY, JSON.stringify(rooms));
  },

  // ===== PINNED ROOMS =====
  getPinnedRooms(): string[] {
    try {
      return JSON.parse(localStorage.getItem(PINNED_ROOMS_KEY) || '[]');
    } catch {
      return [];
    }
  },

  savePinnedRooms(roomIds: string[]) {
    localStorage.setItem(PINNED_ROOMS_KEY, JSON.stringify(roomIds));
  },

  // ===== CUSTOM ROOMS =====
  getCustomRooms(): ChatRoom.Room[] {
    try {
      return JSON.parse(localStorage.getItem(CUSTOM_ROOMS_KEY) || '[]');
    } catch {
      return [];
    }
  },

  saveCustomRooms(rooms: ChatRoom.Room[]) {
    localStorage.setItem(CUSTOM_ROOMS_KEY, JSON.stringify(rooms));
  },

  addCustomRoom(room: ChatRoom.Room) {
    const rooms = this.getCustomRooms();
    const updated = [...rooms, room];
    this.saveCustomRooms(updated);
    return updated;
  },

  removeCustomRoom(roomId: string) {
    const updated = this.getCustomRooms().filter((room) => room.id !== roomId);
    this.saveCustomRooms(updated);
    return updated;
  },
};

export type ViewMode = ChatRoom.ViewMode;
export type RoomMember = ChatRoom.RoomMember;
export type ChatMessage = ChatRoom.ChatMessage;
export type Room = ChatRoom.Room;
export type ChatRoomModel = ChatRoom.ChatRoomModel;
export type RoomSidebarProps = ChatRoom.RoomSidebarProps;
export type ChatContentProps = ChatRoom.ChatContentProps;
export type RoomInfoProps = ChatRoom.RoomInfoProps;
export type MessageInputProps = ChatRoom.MessageInputProps;
