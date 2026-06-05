export type ViewMode = 'discover' | 'myrooms';

export interface RoomMember {
  id?: string;
  name: string;
  avatar: string;
}

export interface ChatMessage {
  id: number;
  name: string;
  avatar?: string;
  time: string;
  color?: string;
  content: string;
  bot?: boolean;
  reactions: string[];
}

export interface Room {
  id: string;
  name: string;
  description: string;

  count?: number;

  memberCount?: number;
  onlineCount?: number;

  members?: RoomMember[];
  onlineUsers?: RoomMember[];

  isPinned?: boolean;
}

export interface ChatRoomModel {
  rooms: Room[];
  myRooms: Room[];
  pinnedRooms: string[];
  selectedRoom: Room;
  messages: ChatMessage[];
  viewMode: ViewMode;

  setSelectedRoom: (room: Room) => void;
  setViewMode: (mode: ViewMode) => void;

  createRoom: (
    name: string,
    description: string,
  ) => void;

  joinRoom: (room: Room) => void;
  leaveRoom: (roomId: string) => void;
  pinRoom: (roomId: string) => boolean;
  deleteRoom: (roomId: string) => void;

  sendMessage: (content: string) => void;
}

export interface RoomSidebarProps {
  rooms: Room[];
  myRooms: Room[];
  pinnedRooms: string[];

  viewMode: ViewMode;

  selectedRoom: Room;

  setViewMode: (mode: ViewMode) => void;

  setSelectedRoom: (room: Room) => void;

  createRoom: (
    roomName: string,
    roomDescription: string,
  ) => void;
}

export interface ChatContentProps {
  room: Room;
  myRooms: Room[];
  messages: ChatMessage[];

  joinRoom: (room: Room) => void;
  leaveRoom: (roomId: string) => void;
  pinRoom: (roomId: string) => boolean;
  deleteRoom: (roomId: string) => void;

  sendMessage: (content: string) => void;
}

export interface RoomInfoProps {
  room: Room;
}

export interface MessageInputProps {
  sendMessage: (content: string) => void;
}