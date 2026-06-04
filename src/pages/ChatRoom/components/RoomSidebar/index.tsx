import { useState } from 'react';

import {
  CompassOutlined,
  PlusOutlined,
  UserOutlined,
  MoreOutlined,
} from '@ant-design/icons';

import {
  Button,
  Input,
  Modal,
  message,
  Dropdown,
  Popconfirm,
} from 'antd';

import styles from './index.less';

interface Props {
  rooms: any[];
  setRooms: (rooms: any[]) => void;

  myRooms: any[];
  setMyRooms: (rooms: any[]) => void;

  pinnedRooms: string[];

  viewMode: 'discover' | 'myrooms';

  setViewMode: (mode: 'discover' | 'myrooms') => void;

  selectedRoom: any;

  setSelectedRoom: (room: any) => void;
}

export default function RoomSidebar({
  rooms,
  setRooms,
  myRooms,
  setMyRooms,
  pinnedRooms,
  viewMode,
  setViewMode,
  selectedRoom,
  setSelectedRoom,
}: Props) {
  const [open, setOpen] = useState(false);
  const [roomName, setRoomName] = useState('');
  const [roomDescription, setRoomDescription] = useState('');

  const createRoom = () => {
    if (!roomName.trim()) {
      message.error('Nhập tên room');
      return;
    }

    const newRoom = {
      id: `room_${Date.now()}`,
      name: roomName,
      description: roomDescription || 'Room mới được tạo',
      count: 1,
    };

    const customRooms = JSON.parse(
      localStorage.getItem('customRooms') || '[]',
    );

    const updatedCustomRooms = [...customRooms, newRoom];

    localStorage.setItem(
      'customRooms',
      JSON.stringify(updatedCustomRooms),
    );

    const updatedRooms = [...rooms, newRoom];
    setRooms(updatedRooms);

    const updatedMyRooms = [...myRooms, newRoom];
    setMyRooms(updatedMyRooms);

    localStorage.setItem('myRooms', JSON.stringify(updatedMyRooms));

    setSelectedRoom(newRoom);
    setViewMode('myrooms');

    setRoomName('');
    setRoomDescription('');
    setOpen(false);

    message.success('Tạo room thành công');
  };

  // ✅ DELETE ROOM (user-side only)
  const deleteRoom = (roomId: string) => {
    const updatedMyRooms = myRooms.filter((r) => r.id !== roomId);
    setMyRooms(updatedMyRooms);
    localStorage.setItem('myRooms', JSON.stringify(updatedMyRooms));

    // chỉ xóa pinned local
    const updatedPinned = pinnedRooms.filter((id) => id !== roomId);
    localStorage.setItem('pinnedRooms', JSON.stringify(updatedPinned));

    // nếu đang ở room bị xóa -> reset
    if (selectedRoom?.id === roomId) {
      setSelectedRoom(rooms[0] || null);
    }

    message.success('Đã xóa room khỏi danh sách của bạn');
  };

  const displayRooms =
    viewMode === 'discover'
      ? rooms
      : [...myRooms].sort((a, b) => {
          const aIndex = pinnedRooms.indexOf(a.id);
          const bIndex = pinnedRooms.indexOf(b.id);

          if (aIndex === -1 && bIndex === -1) return 0;
          if (aIndex === -1) return 1;
          if (bIndex === -1) return -1;

          return aIndex - bIndex;
        });

  return (
    <>
      <div className={styles.sidebar}>
        <div className={styles.header}>
          <span>ROOM CHAT</span>

          <Button
            type="text"
            icon={<PlusOutlined />}
            onClick={() => setOpen(true)}
          />
        </div>

        <div className={styles.menu}>
          <div
            className={`${styles.menuItem} ${
              viewMode === 'discover' ? styles.menuActive : ''
            }`}
            onClick={() => setViewMode('discover')}
          >
            <CompassOutlined />
            <span>Khám phá Rooms</span>
          </div>

          <div
            className={`${styles.menuItem} ${
              viewMode === 'myrooms' ? styles.menuActive : ''
            }`}
            onClick={() => setViewMode('myrooms')}
          >
            <UserOutlined />
            <span>Phòng của tôi</span>

            <div className={styles.badge}>
              {myRooms.length}
            </div>
          </div>
        </div>

        <div className={styles.sectionTitle}>
          {viewMode === 'discover'
            ? 'ROOMS NỔI BẬT 🔥'
            : 'PHÒNG CỦA TÔI ⭐'}
        </div>

        <div className={styles.roomList}>
          {displayRooms.length === 0 && (
            <div className={styles.empty}>
              Chưa tham gia phòng nào
            </div>
          )}

          {displayRooms.map((room) => {
            const isPinned = pinnedRooms.includes(room.id);

            return (
              <div
                key={room.id}
                className={`${styles.roomItem} ${
                  selectedRoom?.id === room.id
                    ? styles.active
                    : ''
                }`}
                onClick={() => setSelectedRoom(room)}
              >
                <div className={styles.roomLeft}>
                  <div className={styles.roomAvatar}>💬</div>

                  <div>
                    <div className={styles.roomName}>
                      {isPinned && '📌 '}
                      {room.name}
                    </div>

                    <div className={styles.roomDescription}>
                      {room.description}
                    </div>
                  </div>
                </div>

                {/* ⭐ 3 CHẤM + DELETE */}
                {viewMode === 'myrooms' && (
                  <Dropdown
                    trigger={['click']}
                    menu={{
                      items: [
                        {
                          key: 'delete',
                          label: (
                            <Popconfirm
                              title="Xóa room khỏi danh sách?"
                              okText="Xóa"
                              cancelText="Hủy"
                              onConfirm={() => deleteRoom(room.id)}
                            >
                              <span style={{ color: 'red' }}>
                                Xóa room
                              </span>
                            </Popconfirm>
                          ),
                        },
                      ],
                    }}
                  >
                    <MoreOutlined style={{ cursor: 'pointer' }} />
                  </Dropdown>
                )}

                <div className={styles.roomCount}>
                  {room.count}
                </div>
              </div>
            );
          })}
        </div>

        <Button
          block
          className={styles.createButton}
          icon={<PlusOutlined />}
          onClick={() => setOpen(true)}
        >
          Tạo room mới
        </Button>
      </div>

      <Modal
        title="Tạo Room mới"
        open={open}
        onCancel={() => setOpen(false)}
        onOk={createRoom}
        okText="Tạo"
        cancelText="Hủy"
      >
        <Input
          placeholder="Tên room"
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
          style={{ marginBottom: 12 }}
        />

        <Input.TextArea
          rows={4}
          placeholder="Mô tả room"
          value={roomDescription}
          onChange={(e) => setRoomDescription(e.target.value)}
        />
      </Modal>
    </>
  );
}