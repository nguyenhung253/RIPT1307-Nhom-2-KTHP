import { useEffect, useState } from 'react';
import { message } from 'antd';

import { chatRoomService } from '@/services/chatRoomService';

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

  useEffect(() => {
    const savedRooms =
      chatRoomService.getMyRooms();

    const savedPinned =
      chatRoomService.getPinnedRooms();

    const customRooms =
      chatRoomService.getCustomRooms();

    setMyRooms(savedRooms);
    setPinnedRooms(savedPinned);

    if (customRooms.length) {
      setRooms([
        ...defaultRooms,
        ...customRooms,
      ]);
    }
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

    chatRoomService.addCustomRoom(
      newRoom,
    );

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
  };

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
};