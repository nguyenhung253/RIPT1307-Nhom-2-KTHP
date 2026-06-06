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
  Dropdown,
  Popconfirm,
} from 'antd';

import type {
  RoomSidebarProps,
} from '@/services/chatRoom';

import styles from './index.less';

export default function RoomSidebar({
  rooms,
  myRooms,
  pinnedRooms,

  viewMode,
  selectedRoom,

  setViewMode,
  setSelectedRoom,

  createRoom,
}: RoomSidebarProps) {
  const [open, setOpen] =
    useState(false);

  const [roomName, setRoomName] =
    useState('');

  const [
    roomDescription,
    setRoomDescription,
  ] = useState('');

  const handleCreateRoom =
    () => {
      createRoom(
        roomName,
        roomDescription,
      );

      setRoomName('');
      setRoomDescription('');
      setOpen(false);
    };

  const displayRooms =
    viewMode === 'discover'
      ? rooms
      : [...myRooms].sort((a, b) => {
          const aIndex =
            pinnedRooms.indexOf(a.id);

          const bIndex =
            pinnedRooms.indexOf(b.id);

          if (
            aIndex === -1 &&
            bIndex === -1
          )
            return 0;

          if (aIndex === -1)
            return 1;

          if (bIndex === -1)
            return -1;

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
            onClick={() =>
              setOpen(true)
            }
          />
        </div>

        <div className={styles.menu}>
          <div
            className={`${styles.menuItem} ${
              viewMode === 'discover'
                ? styles.menuActive
                : ''
            }`}
            onClick={() =>
              setViewMode(
                'discover',
              )
            }
          >
            <CompassOutlined />
            <span>
              Khám phá Rooms
            </span>
          </div>

          <div
            className={`${styles.menuItem} ${
              viewMode === 'myrooms'
                ? styles.menuActive
                : ''
            }`}
            onClick={() =>
              setViewMode(
                'myrooms',
              )
            }
          >
            <UserOutlined />

            <span>
              Phòng của tôi
            </span>

            <div
              className={styles.badge}
            >
              {myRooms.length}
            </div>
          </div>
        </div>

        <div
          className={
            styles.sectionTitle
          }
        >
          {viewMode ===
          'discover'
            ? 'ROOMS NỔI BẬT 🔥'
            : 'PHÒNG CỦA TÔI ⭐'}
        </div>

        <div
          className={styles.roomList}
        >
          {displayRooms.length ===
            0 && (
            <div
              className={
                styles.empty
              }
            >
              Chưa tham gia phòng
              nào
            </div>
          )}

          {displayRooms.map(
            (room) => {
              const isPinned =
                pinnedRooms.includes(
                  room.id,
                );

              return (
                <div
                  key={room.id}
                  className={`${
                    styles.roomItem
                  } ${
                    selectedRoom?.id ===
                    room.id
                      ? styles.active
                      : ''
                  }`}
                  onClick={() =>
                    setSelectedRoom(
                      room,
                    )
                  }
                >
                  <div
                    className={
                      styles.roomLeft
                    }
                  >
                    <div
                      className={
                        styles.roomAvatar
                      }
                    >
                      💬
                    </div>

                    <div>
                      <div
                        className={
                          styles.roomName
                        }
                      >
                        {isPinned &&
                          '📌 '}
                        {room.name}
                      </div>

                      <div
                        className={
                          styles.roomDescription
                        }
                      >
                        {
                          room.description
                        }
                      </div>
                    </div>
                  </div>

                  {viewMode ===
                    'myrooms' && (
                    <Dropdown
                      trigger={[
                        'click',
                      ]}
                      menu={{
                        items: [
                          {
                            key:
                              'info',
                            label:
                              'Room của bạn',
                          },
                        ],
                      }}
                    >
                      <MoreOutlined
                        style={{
                          cursor:
                            'pointer',
                        }}
                      />
                    </Dropdown>
                  )}

                  <div
                    className={
                      styles.roomCount
                    }
                  >
                    {room.count ??
                      0}
                  </div>
                </div>
              );
            },
          )}
        </div>

        <Button
          block
          icon={<PlusOutlined />}
          className={
            styles.createButton
          }
          onClick={() =>
            setOpen(true)
          }
        >
          Tạo room mới
        </Button>
      </div>

      <Modal
        title="Tạo Room mới"
        open={open}
        onCancel={() =>
          setOpen(false)
        }
        onOk={
          handleCreateRoom
        }
        okText="Tạo"
        cancelText="Hủy"
      >
        <Input
          placeholder="Tên room"
          value={roomName}
          onChange={(e) =>
            setRoomName(
              e.target.value,
            )
          }
          style={{
            marginBottom: 12,
          }}
        />

        <Input.TextArea
          rows={4}
          placeholder="Mô tả room"
          value={
            roomDescription
          }
          onChange={(e) =>
            setRoomDescription(
              e.target.value,
            )
          }
        />
      </Modal>
    </>
  );
}