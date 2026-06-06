import { useEffect, useState, useRef } from 'react';
import { message } from 'antd';

import { chatRoomService } from '@/services/chatRoomService';
import chatApi from '@/services/chatApi';
import { socket } from '@/services/socket';

import {
  Room,
  ChatMessage,
  ViewMode,
} from '@/types/chatRoom';

export const defaultRooms: Room[] = [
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
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    description: 'AI, ML, LLM, Data Science',
  },
  {
    id: 'backend',
    name: 'Backend Development',
    description: 'Backend, API, Database',
  },
  {
    id: 'frontend',
    name: 'Frontend Development',
    description: 'Frontend, UI/UX, Web',
  },
  {
    id: 'devops',
    name: 'DevOps & Cloud',
    description: 'Docker, K8s, CI/CD',
  },
];

export const useChatRoomModel = () => {
  const [rooms, setRooms] =
    useState<Room[]>(defaultRooms);

  const [myRooms, setMyRooms] =
    useState<Room[]>([]);

  const [pinnedRooms, setPinnedRooms] =
    useState<string[]>([]);

  const [messages, setMessages] =
    useState<ChatMessage[]>([]);

  const [viewMode, setViewMode] =
    useState<ViewMode>('discover');

  const [selectedRoom, setSelectedRoom] =
    useState<Room>(defaultRooms[0]);

  const prevRoomRef = useRef<Room | null>(null);

  useEffect(() => {
    let mounted = true;

    const savedRooms = chatRoomService.getMyRooms();
    const savedPinned = chatRoomService.getPinnedRooms();
    const customRooms = chatRoomService.getCustomRooms();

    setMyRooms(savedRooms);
    setPinnedRooms(savedPinned);

    if (customRooms.length) {
      setRooms([
        ...defaultRooms,
        ...customRooms,
      ]);
    }

    // Load rooms from backend (best-effort)
    void (async () => {
      try {
        const res = await chatApi.listRooms({ page: 1, limit: 50 });
        if (!mounted) return;
        const data = (res && (res.data || res)) || [];
        if (Array.isArray(data)) {
          const merged = [
            ...defaultRooms.filter((d) => !data.find((r: any) => r.id === d.id)),
            ...data,
          ];
          setRooms(merged);
        }
      } catch {
        // ignore
      }
    })();

    // Socket handlers
    const handleNewMessage = (payload: { roomId: string; message: any }) => {
      if (payload.roomId === selectedRoom?.id) {
        setMessages((prev) => [...prev, payload.message]);
      }
    };

    const handleTyping = (_payload: any) => {
      // no-op for now
    };

    socket.on('chat:message:new', handleNewMessage);
    socket.on('chat:typing:start', handleTyping);
    socket.on('chat:typing:stop', handleTyping);

    return () => {
      mounted = false;
      socket.off('chat:message:new', handleNewMessage);
      socket.off('chat:typing:start', handleTyping);
      socket.off('chat:typing:stop', handleTyping);
    };
  }, []);

  const createRoom = (
    roomName: string,
    roomDescription: string,
  ) => {
    if (!roomName.trim()) {
      message.error('Nhập tên room');
      return;
    }

    const newRoom: Room = {
      id: `room_${Date.now()}`,
      name: roomName,
      description:
        roomDescription ||
        'Room mới được tạo',
      count: 1,
    };

    // Try create room on backend; fallback to local custom room
    void (async () => {
      try {
        const payload: any = {
          type: 'GROUP',
          name: roomName,
          memberIds: [],
        };

        const res = await chatApi.createRoom(payload as any);
        const room = (res && (res.data || res)) || null;
        if (room) {
          const updatedRooms = [...rooms, room];
          setRooms(updatedRooms);

          const updatedMyRooms = [...myRooms, room];
          setMyRooms(updatedMyRooms);
          chatRoomService.saveMyRooms(updatedMyRooms);

          setSelectedRoom(room);
          setViewMode('myrooms');

          message.success('Tạo room thành công');
          return;
        }
      } catch {
        // ignore, fallback to local
      }

      // Fallback: local-only room
      chatRoomService.addCustomRoom(newRoom);

      const updatedRooms = [
        ...rooms,
        newRoom,
      ];

      setRooms(updatedRooms);

      const updatedMyRooms = [
        ...myRooms,
        newRoom,
      ];

      setMyRooms(updatedMyRooms);

      chatRoomService.saveMyRooms(
        updatedMyRooms,
      );

      setSelectedRoom(newRoom);

      setViewMode('myrooms');

      message.success(
        'Tạo room thành công',
      );
    })();
  };

  const joinRoom = (room: Room) => {
    const exists = myRooms.find(
      (r) => r.id === room.id,
    );

    if (exists) return;

    const updated = [...myRooms, room];

    setMyRooms(updated);

    chatRoomService.saveMyRooms(
      updated,
    );
    // Join socket room
    try {
      socket.emit('chat:join-room', room.id);
    } catch {
      // ignore
    }
  };

  const leaveRoom = (
    roomId: string,
  ) => {
    const updatedMyRooms =
      myRooms.filter(
        (room) => room.id !== roomId,
      );

    setMyRooms(updatedMyRooms);

    chatRoomService.saveMyRooms(
      updatedMyRooms,
    );

    const updatedPinned =
      pinnedRooms.filter(
        (id) => id !== roomId,
      );

    setPinnedRooms(updatedPinned);

    chatRoomService.savePinnedRooms(
      updatedPinned,
    );

    if (
      selectedRoom?.id === roomId
    ) {
      setSelectedRoom(
        defaultRooms[0],
      );
    }

    try {
      socket.emit('chat:leave-room', roomId);
    } catch {
      // ignore
    }
  };

  // Join/leave socket room and load messages when selectedRoom changes
  useEffect(() => {
    const prev = prevRoomRef.current;
    if (prev && prev.id) {
      socket.emit('chat:leave-room', prev.id);
    }

    if (selectedRoom && selectedRoom.id) {
      socket.emit('chat:join-room', selectedRoom.id);

      void (async () => {
        try {
          const res = await chatApi.getMessages(selectedRoom.id, { page: 1, limit: 50 });
          const data = (res && (res.data || res)) || [];
          if (Array.isArray(data)) {
            setMessages(
              data.map((m: any) => ({
                id: m.id || m._id || Date.now(),
                name: m.senderName || m.name || 'Unknown',
                avatar: m.senderAvatar || m.avatar || '',
                time: m.createdAt || m.time || new Date().toLocaleTimeString(),
                color: '#1677ff',
                content: m.content,
                reactions: m.reactions || [],
              })),
            );
            // Mark room as read after loading messages
            try {
              await chatApi.markRead(selectedRoom.id);
            } catch {
              // ignore
            }
          }
        } catch {
          // ignore
        }
      })();
    }

    prevRoomRef.current = selectedRoom;
  }, [selectedRoom]);

  const pinRoom = (
    roomId: string,
  ) => {
    const isPinned =
      pinnedRooms.includes(roomId);

    const updated = isPinned
      ? pinnedRooms.filter(
          (id) => id !== roomId,
        )
      : [roomId, ...pinnedRooms];

    setPinnedRooms(updated);

    chatRoomService.savePinnedRooms(
      updated,
    );

    return !isPinned;
  };

  const deleteRoom = (
    roomId: string,
  ) => {
    const updatedRooms =
      rooms.filter(
        (room) => room.id !== roomId,
      );

    setRooms(updatedRooms);

    const updatedMyRooms =
      myRooms.filter(
        (room) => room.id !== roomId,
      );

    setMyRooms(updatedMyRooms);

    chatRoomService.saveMyRooms(
      updatedMyRooms,
    );

    const updatedPinned =
      pinnedRooms.filter(
        (id) => id !== roomId,
      );

    setPinnedRooms(updatedPinned);

    chatRoomService.savePinnedRooms(
      updatedPinned,
    );

    chatRoomService.removeCustomRoom(
      roomId,
    );

    if (
      selectedRoom?.id === roomId
    ) {
      setSelectedRoom(
        updatedRooms[0] ||
          defaultRooms[0],
      );
    }

    message.success('Đã xóa room');
  };

  const sendMessage = (
    content: string,
  ) => {
    if (!content.trim()) return;

    const newMessage: ChatMessage =
      {
        id: Date.now(),
        name: 'Bạn',
        avatar:
          'https://i.pravatar.cc/150?img=50',
        time:
          new Date().toLocaleTimeString(
            [],
            {
              hour: '2-digit',
              minute: '2-digit',
            },
          ),
        color: '#1677ff',
        content,
        reactions: [],
      };

    setMessages((prev) => [
      ...prev,
      newMessage,
    ]);

    // REST fallback: gửi message lên backend nếu có kết nối
    try {
      if (selectedRoom && selectedRoom.id) {
        // fire-and-forget
        void chatApi.sendMessage(selectedRoom.id, { content });
      }
    } catch (err) {
      // ignore errors; messages will still appear locally
      // eslint-disable-next-line no-console
      console.debug('chat send fallback failed', err);
    }
  };

  const deleteMessage = async (roomId: string, messageId: string) => {
    try {
      await chatApi.deleteMessage(roomId, messageId);
      setMessages((prev) => prev.filter((m) => String(m.id) !== String(messageId)));
      return true;
    } catch (err) {
      return false;
    }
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
    deleteMessage,
  };
};