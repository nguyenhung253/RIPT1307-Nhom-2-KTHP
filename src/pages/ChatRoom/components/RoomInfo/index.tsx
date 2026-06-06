import { useState } from 'react';
import { Modal, Avatar } from 'antd';

import type {
  RoomInfoProps,
  RoomMember,
} from '@/services/chatRoom';

import styles from './index.less';

export default function RoomInfo({
  room,
}: RoomInfoProps) {
  const [openMembers, setOpenMembers] =
    useState(false);

  const members: RoomMember[] =
    room?.members ?? [];

  const onlineUsers: RoomMember[] =
    room?.onlineUsers ?? [];

  const featured =
    members.slice(0, 5);

  const remaining =
    members.length -
    featured.length;

  return (
    <>
      <div className={styles.roomInfo}>
        <div className={styles.card}>
          <div className={styles.title}>
            GIỚI THIỆU ROOM
          </div>

          <div
            className={
              styles.description
            }
          >
            {room?.description}
            <br />
            Tham gia cộng đồng và
            trao đổi kiến thức cùng
            mọi người.
          </div>

          <div
            className={
              styles.infoItem
            }
          >
            Tạo bởi QStack Admin
          </div>

          <div
            className={
              styles.infoItem
            }
          >
            Ngày tạo:
            15/01/2024
          </div>

          <div
            className={
              styles.infoItem
            }
          >
            Ngôn ngữ:
            Tiếng Việt, English
          </div>

          <div
            className={styles.tags}
          >
            <span>
              #
              {room?.name
                ?.toLowerCase()
                .replaceAll(
                  ' ',
                  '-',
                ) || 'room'}
            </span>

            <span>#qstack</span>

            <span>
              #community
            </span>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.title}>
            THÀNH VIÊN NỔI BẬT
          </div>

          <div
            className={
              styles.featured
            }
          >
            <Avatar.Group maxCount={5}>
              {members.map((member) => (
                <Avatar
                  key={member.id || member.name}
                  src={member.avatar || undefined}
                  alt={member.name}
                  size={42}
                  style={{ backgroundColor: '#1677ff', color: '#fff' }}
                >
                  {member.name ? member.name.charAt(0).toUpperCase() : 'U'}
                </Avatar>
              ))}
            </Avatar.Group>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.title}>
            THÀNH VIÊN ONLINE (
            {
              onlineUsers.length
            }
            )
          </div>

          {onlineUsers
            .slice(0, 5)
            .map((user) => (
              <div
                key={
                  user.id ||
                  user.name
                }
                className={
                  styles.onlineUser
                }
              >
                <Avatar
                  src={user.avatar || undefined}
                  alt={user.name}
                  size={42}
                  style={{ backgroundColor: '#52c41a', color: '#fff' }}
                >
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </Avatar>

                <div>
                  <div
                    className={
                      styles.userName
                    }
                  >
                    {user.name}
                  </div>

                  <div
                    className={
                      styles.online
                    }
                  >
                    Đang online
                  </div>
                </div>
              </div>
            ))}

          <div
            className={
              styles.viewAll
            }
            style={{
              cursor: 'pointer',
            }}
            onClick={() =>
              setOpenMembers(
                true,
              )
            }
          >
            Xem tất cả →
          </div>
        </div>
      </div>

      <Modal
        title="Tất cả thành viên online"
        open={openMembers}
        footer={null}
        onCancel={() =>
          setOpenMembers(
            false,
          )
        }
      >
        {onlineUsers.length ===
        0 ? (
          <div
            style={{
              textAlign:
                'center',
              opacity: 0.5,
            }}
          >
            Chưa có người online
          </div>
        ) : (
          onlineUsers.map(
            (user) => (
              <div
                key={
                  user.id ||
                  user.name
                }
                className={
                  styles.onlineUser
                }
                style={{
                  marginBottom: 12,
                }}
              >
                <Avatar
                  src={user.avatar || undefined}
                  alt={user.name}
                  size={42}
                  style={{ backgroundColor: '#52c41a', color: '#fff' }}
                >
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </Avatar>

                <div>
                  <div
                    className={
                      styles.userName
                    }
                  >
                    {user.name}
                  </div>

                  <div
                    className={
                      styles.online
                    }
                  >
                    Đang online
                  </div>
                </div>
              </div>
            ),
          )
        )}
      </Modal>
    </>
  );
}