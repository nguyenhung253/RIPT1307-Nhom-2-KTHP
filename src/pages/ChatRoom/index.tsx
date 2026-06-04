import { useEffect, useState } from 'react';
import { message } from 'antd';

import RoomSidebar from './components/RoomSidebar';
import ChatContent from './components/ChatContent';
import RoomInfo from './components/RoomInfo';

import styles from './index.less';

export const defaultRooms = [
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

export default function ChatRoomPage() {
  const [rooms, setRooms] = useState<any[]>(defaultRooms);
  const [viewMode, setViewMode] = useState<'discover' | 'myrooms'>('discover');
  const [myRooms, setMyRooms] = useState<any[]>([]);
  const [pinnedRooms, setPinnedRooms] = useState<string[]>([]);
  const [selectedRoom, setSelectedRoom] = useState(defaultRooms[0]);

  // 👉 KHÔNG còn message fake
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    const savedRooms = localStorage.getItem('myRooms');
    const savedPinned = localStorage.getItem('pinnedRooms');
    const savedCustomRooms = localStorage.getItem('customRooms');

    if (savedRooms) setMyRooms(JSON.parse(savedRooms));
    if (savedPinned) setPinnedRooms(JSON.parse(savedPinned));

    if (savedCustomRooms) {
      setRooms([...defaultRooms, ...JSON.parse(savedCustomRooms)]);
    }
  }, []);

  const joinRoom = (room: any) => {
    const exists = myRooms.find((r) => r.id === room.id);
    if (exists) return;

    const updated = [...myRooms, room];
    setMyRooms(updated);
    localStorage.setItem('myRooms', JSON.stringify(updated));
  };

  const leaveRoom = (roomId: string) => {
    const updatedMyRooms = myRooms.filter((r) => r.id !== roomId);
    setMyRooms(updatedMyRooms);
    localStorage.setItem('myRooms', JSON.stringify(updatedMyRooms));

    const updatedPinned = pinnedRooms.filter((id) => id !== roomId);
    setPinnedRooms(updatedPinned);
    localStorage.setItem('pinnedRooms', JSON.stringify(updatedPinned));

    if (selectedRoom?.id === roomId) {
      setSelectedRoom(defaultRooms[0]);
    }
  };

  const pinRoom = (roomId: string) => {
    const isPinned = pinnedRooms.includes(roomId);

    const updated = isPinned
      ? pinnedRooms.filter((id) => id !== roomId)
      : [roomId, ...pinnedRooms];

    setPinnedRooms(updated);
    localStorage.setItem('pinnedRooms', JSON.stringify(updated));

    return !isPinned;
  };

  // ✅ FIX: xóa room sạch cả hệ thống frontend
  const deleteRoom = (roomId: string) => {
    const updatedRooms = rooms.filter((r) => r.id !== roomId);
    setRooms(updatedRooms);

    const updatedMyRooms = myRooms.filter((r) => r.id !== roomId);
    setMyRooms(updatedMyRooms);
    localStorage.setItem('myRooms', JSON.stringify(updatedMyRooms));

    const updatedPinned = pinnedRooms.filter((id) => id !== roomId);
    setPinnedRooms(updatedPinned);
    localStorage.setItem('pinnedRooms', JSON.stringify(updatedPinned));

    const savedCustomRooms = JSON.parse(localStorage.getItem('customRooms') || '[]');
    const updatedCustom = savedCustomRooms.filter((r: any) => r.id !== roomId);
    localStorage.setItem('customRooms', JSON.stringify(updatedCustom));

    if (selectedRoom?.id === roomId) {
      setSelectedRoom(updatedRooms[0] || defaultRooms[0]);
    }

    message.success('Đã xóa room');
  };

  const sendMessage = (content: string) => {
    if (!content.trim()) return;

    const newMessage = {
      id: Date.now(),
      name: 'Bạn',
      avatar: 'https://i.pravatar.cc/150?img=50',
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      color: '#1677ff',
      content,
      reactions: [],
    };

    setMessages((prev) => [...prev, newMessage]);
  };

  return (
    <div className={styles.wrapper}>
      <RoomSidebar
        rooms={rooms}
        setRooms={setRooms}
        myRooms={myRooms}
        setMyRooms={setMyRooms}
        pinnedRooms={pinnedRooms}
        viewMode={viewMode}
        setViewMode={setViewMode}
        selectedRoom={selectedRoom}
        setSelectedRoom={setSelectedRoom}
      />

      <ChatContent
        room={selectedRoom}
        myRooms={myRooms}
        joinRoom={joinRoom}
        leaveRoom={leaveRoom}
        pinRoom={pinRoom}
        messages={messages}
        sendMessage={sendMessage}
        deleteRoom={deleteRoom}
      />

      <RoomInfo room={selectedRoom} />
    </div>
  );
}