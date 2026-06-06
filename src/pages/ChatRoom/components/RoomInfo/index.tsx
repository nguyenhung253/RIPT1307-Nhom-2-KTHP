import { useState } from 'react';
import { Modal } from 'antd';

import type {
  RoomInfoProps,
  RoomMember,
} from '@/types/chatRoom';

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
            👤 Tạo bởi QStack Admin
          </div>

          <div
            className={
              styles.infoItem
            }
          >
            📅 Ngày tạo:
            15/01/2024
          </div>

          <div
            className={
              styles.infoItem
            }
          >
            🌐 Ngôn ngữ:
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
            {featured.map(
              (member) => (
                <img
                  key={
                    member.id ||
                    member.name
                  }
                  src={
                    member.avatar
                  }
                  alt={
                    member.name
                  }
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius:
                      '50%',
                  }}
                />
              ),
            )}

            {remaining > 0 && (
              <div
                className={
                  styles.more
                }
              >
                +{remaining}
              </div>
            )}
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
                <img
                  src={
                    user.avatar
                  }
                  alt={
                    user.name
                  }
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius:
                      '50%',
                  }}
                />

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
                <img
                  src={
                    user.avatar
                  }
                  alt={
                    user.name
                  }
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius:
                      '50%',
                  }}
                />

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