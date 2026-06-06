declare namespace ChatRoom {
  export type ViewMode = 'discover' | 'myrooms';

  export interface RoomMember {
    id?: string;
    name: string;
    avatar: string;
  }

  export interface ChatMessage {
    id: number;
    senderId?: string;
    name: string;
    avatar?: string;
    time: string;
    color?: string;
    content: string;
    bot?: boolean;
    reactions: string[];
    isMine?: boolean;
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

    createRoom: (name: string, description: string) => void;

    joinRoom: (room: Room) => void;
    leaveRoom: (roomId: string) => void;
    pinRoom: (roomId: string) => boolean;
    deleteRoom: (roomId: string) => void;

    sendMessage: (content: string) => void;
  }
}
