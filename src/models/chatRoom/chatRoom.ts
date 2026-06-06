import { chatRoomService } from '@/services/chatRoom';
import { socket } from '@/services/socket';
import { useModel } from '@umijs/max';
import { message } from 'antd';
import { useEffect, useRef, useState } from 'react';

export const defaultRooms: ChatRoom.Room[] = [
  {
    id: 'general',
    name: 'QStack General',
    description: 'Thảo luận chung mọi chủ đề',
  },
  {
    id: 'aws',
    name: 'AWS Community VN',
    description: 'Hỏi đáp về AWS',
  },
];

const mapApiRoomToRoom = (r: any): ChatRoom.Room => ({
  id: r.id,
  name: r.name || 'Room Chat',
  description:
    r.description ||
    (r.type === 'DIRECT' ? 'Trò chuyện trực tiếp' : 'Thảo luận nhóm'),
  count: r.members?.length || 0,
  memberCount: r.memberCount || r.members?.length || 0,
  onlineCount: r.onlineCount || 0,
  members: r.members || [],
  onlineUsers: r.onlineUsers || [],
});

const mapApiMessageToChatMessage = (
  m: any,
  currentUserId?: string,
): ChatRoom.ChatMessage => {
  const timeStr = new Date(m.createdAt || m.time).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  return {
    id: m.id,
    senderId: m.senderId || m.sender?.id,
    name: m.sender?.fullName || 'Người dùng ẩn danh',
    avatar: m.sender?.avatarUrl || 'https://i.pravatar.cc/150?img=50',
    time: timeStr,
    color: '#1677ff',
    content: m.content,
    reactions: [],
    isMine: currentUserId
      ? m.senderId === currentUserId || m.sender?.id === currentUserId
      : false,
  };
};

export default function useChatRoomModel() {
  const { user: currentUser } = useModel('auth.auth');
  const [rooms, setRooms] = useState<ChatRoom.Room[]>(defaultRooms);
  const [myRooms, setMyRooms] = useState<ChatRoom.Room[]>([]);
  const [pinnedRooms, setPinnedRooms] = useState<string[]>([]);
  const [messages, setMessages] = useState<ChatRoom.ChatMessage[]>([]);
  const [viewMode, setViewMode] = useState<ChatRoom.ViewMode>('discover');
  const [selectedRoom, setSelectedRoom] = useState<ChatRoom.Room>(
    defaultRooms[0],
  );

  const selectedRoomRef = useRef<ChatRoom.Room>(selectedRoom);
  useEffect(() => {
    selectedRoomRef.current = selectedRoom;
  }, [selectedRoom]);

  // Authenticate socket and load rooms on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      socket.auth = { token };
      socket.disconnect().connect();
    }

    const loadRoomsAndMessages = async () => {
      try {
        if (!token) return;

        // Load tất cả public rooms từ backend (discover mode)
        let apiRooms = await chatRoomService.getRoomsApi('discover');

        if (apiRooms && apiRooms.length > 0) {
          const mappedRooms = apiRooms.map(mapApiRoomToRoom);
          setRooms(mappedRooms);
          setSelectedRoom(mappedRooms[0]);
        }

        // Load my rooms từ backend
        let myApiRooms = await chatRoomService.getRoomsApi('myrooms');
        if (myApiRooms && myApiRooms.length > 0) {
          const mappedMyRooms = myApiRooms.map(mapApiRoomToRoom);
          setMyRooms(mappedMyRooms);
        }
      } catch (err) {
        console.error('Failed to load chat rooms:', err);
      }
    };

    loadRoomsAndMessages();

    // Setup local storage saved settings
    const savedPinned = chatRoomService.getPinnedRooms();
    setPinnedRooms(savedPinned);
  }, []);

  // Listen to room switching
  useEffect(() => {
    if (
      !selectedRoom ||
      selectedRoom.id === 'general' ||
      selectedRoom.id === 'aws'
    ) {
      return;
    }

    const roomId = selectedRoom.id;

    const setupRoom = async () => {
      // Kiểm tra xem user đã join room này chưa
      const isJoined = myRooms.some((r) => r.id === roomId);

      // Nếu chưa join, tự động join
      if (!isJoined) {
        try {
          await chatRoomService.joinRoomApi(roomId);
          // Thêm vào myRooms sau khi join thành công
          setMyRooms((prev) => {
            // Tránh duplicate
            if (prev.some((r) => r.id === roomId)) return prev;
            return [...prev, selectedRoom];
          });
          console.log('Auto-joined room:', selectedRoom.name);
        } catch (err: any) {
          console.error('Auto-join failed:', err);
          // Nếu user đã là member, API sẽ trả về message "Bạn đã là thành viên"
          // Trong trường hợp này, vẫn thêm vào myRooms
          if (err?.message?.includes('đã là thành viên')) {
            setMyRooms((prev) => {
              if (prev.some((r) => r.id === roomId)) return prev;
              return [...prev, selectedRoom];
            });
          }
        }
      }

      // Join socket room
      socket.emit('chat:join-room', roomId);

      // Load message history
      try {
        const historyMessages = await chatRoomService.getRoomMessagesApi(
          roomId,
        );
        if (historyMessages) {
          const mapped = historyMessages.map((m) =>
            mapApiMessageToChatMessage(m, currentUser?.id),
          );
          setMessages(mapped.reverse());
        }
      } catch (err) {
        console.error('Failed to load room messages:', err);
      }
    };

    setupRoom();

    return () => {
      socket.emit('chat:leave-room', roomId);
    };
  }, [selectedRoom, currentUser]);

  // Listen to incoming real-time socket messages
  useEffect(() => {
    const handleNewMessage = (data: { roomId: string; message: any }) => {
      if (data && data.roomId === selectedRoomRef.current?.id) {
        const chatMsg = mapApiMessageToChatMessage(
          data.message,
          currentUser?.id,
        );
        setMessages((prev) => {
          // Prevent duplicates
          if (prev.some((m) => m.id === chatMsg.id)) return prev;
          return [...prev, chatMsg];
        });
      }
    };

    socket.on('chat:message:new', handleNewMessage);

    return () => {
      socket.off('chat:message:new', handleNewMessage);
    };
  }, [currentUser]);

  const createRoom = async (roomName: string, roomDescription: string) => {
    if (!roomName.trim()) {
      message.error('Nhập tên room');
      return;
    }

    try {
      // Tạo public room GROUP
      const created = await chatRoomService.createRoomApi(roomName, 'GROUP');
      if (created) {
        const mapped = mapApiRoomToRoom(created);
        setRooms((prev) => [...prev, mapped]);
        setMyRooms((prev) => [...prev, mapped]);
        setSelectedRoom(mapped);
        message.success('Tạo room thành công');
      }
    } catch (err: any) {
      console.error('Create room failed:', err);
      const errorMsg = err?.message || 'Tạo room thất bại';
      message.error(errorMsg);
    }
  };

  const joinRoom = async (room: ChatRoom.Room) => {
    const exists = myRooms.find((r) => r.id === room.id);
    if (exists) {
      message.info('Bạn đã là thành viên của room này');
      return;
    }

    try {
      await chatRoomService.joinRoomApi(room.id);
      const updated = [...myRooms, room];
      setMyRooms(updated);
      message.success(`Đã tham gia ${room.name}`);
    } catch (err: any) {
      console.error('Join room failed:', err);
      const errorMsg = err?.message || 'Tham gia room thất bại';
      message.error(errorMsg);
    }
  };

  const leaveRoom = async (roomId: string) => {
    try {
      await chatRoomService.leaveRoomApi(roomId);
      const updatedMyRooms = myRooms.filter((room) => room.id !== roomId);
      setMyRooms(updatedMyRooms);

      const updatedPinned = pinnedRooms.filter((id) => id !== roomId);
      setPinnedRooms(updatedPinned);
      chatRoomService.savePinnedRooms(updatedPinned);

      if (selectedRoom?.id === roomId) {
        setSelectedRoom(rooms[0] || defaultRooms[0]);
      }

      message.success('Đã rời khỏi room');
    } catch (err: any) {
      console.error('Leave room failed:', err);
      const errorMsg = err?.message || 'Rời room thất bại';
      message.error(errorMsg);
    }
  };

  const pinRoom = (roomId: string) => {
    const isPinned = pinnedRooms.includes(roomId);
    const updated = isPinned
      ? pinnedRooms.filter((id) => id !== roomId)
      : [roomId, ...pinnedRooms];

    setPinnedRooms(updated);
    chatRoomService.savePinnedRooms(updated);
    return !isPinned;
  };

  const deleteRoom = (roomId: string) => {
    const updatedRooms = rooms.filter((room) => room.id !== roomId);
    setRooms(updatedRooms);

    const updatedMyRooms = myRooms.filter((room) => room.id !== roomId);
    setMyRooms(updatedMyRooms);
    chatRoomService.saveMyRooms(updatedMyRooms);

    const updatedPinned = pinnedRooms.filter((id) => id !== roomId);
    setPinnedRooms(updatedPinned);
    chatRoomService.savePinnedRooms(updatedPinned);

    if (selectedRoom?.id === roomId) {
      setSelectedRoom(updatedRooms[0] || defaultRooms[0]);
    }

    message.success('Đã xóa room');
  };

  const sendMessage = (content: string) => {
    if (!content.trim()) return;

    if (selectedRoom.id === 'general' || selectedRoom.id === 'aws') {
      message.warning('Vui lòng kết nối vào room thật để gửi tin nhắn');
      return;
    }

    // Emit chat message send to backend
    socket.emit('chat:message:send', {
      roomId: selectedRoom.id,
      content: content.trim(),
    });
  };

  return {
    rooms,
    myRooms,
    pinnedRooms,
    messages,
    viewMode,
    selectedRoom,
    setViewMode,
    setSelectedRoom,
    createRoom,
    joinRoom,
    leaveRoom,
    pinRoom,
    deleteRoom,
    sendMessage,
  };
}
