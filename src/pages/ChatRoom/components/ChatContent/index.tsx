import {
  BellOutlined,
  MoreOutlined,
  PushpinOutlined,
} from '@ant-design/icons';

import {
  Avatar,
  Button,
  Dropdown,
  Popconfirm,
  message,
} from 'antd';

import MessageInput from '../MessageInput';

import type {
  ChatContentProps,
} from '@/types/chatRoom';

import styles from './index.less';

export default function ChatContent({
  room,
  myRooms,

  messages,

  joinRoom,
  leaveRoom,
  pinRoom,
  deleteRoom,

  sendMessage,
}: ChatContentProps) {
  const joined =
    myRooms.some(
      (item) =>
        item.id === room.id,
    );

  const isPinned =
    room?.isPinned ?? false;

  const handleJoin = () => {
    if (joined) {
      leaveRoom(room.id);

      message.success(
        `Đã rời ${room.name}`,
      );

      return;
    }

    joinRoom(room);

    message.success(
      `Đã tham gia ${room.name}`,
    );
  };

  const handlePinRoom =
    () => {
      if (!joined) {
        joinRoom(room);
      }

      const pinned =
        pinRoom(room.id);

      message.success(
        pinned
          ? `📌 Đã ghim ${room.name}`
          : `📌 Đã bỏ ghim ${room.name}`,
      );
    };

  const handleDeleteRoom =
    () => {
      deleteRoom(room.id);

      message.success(
        `Đã xóa ${room.name}`,
      );
    };

  const menuItems = [
    {
      key: 'delete',
      label: (
        <Popconfirm
          title="Xóa room này?"
          description="Chỉ xóa khỏi danh sách của bạn"
          onConfirm={
            handleDeleteRoom
          }
          okText="Xóa"
          cancelText="Hủy"
        >
          <span
            style={{
              color: 'red',
            }}
          >
            Xóa room
          </span>
        </Popconfirm>
      ),
    },
  ];

  const memberCount =
    room?.memberCount || 0;

  const onlineCount =
    room?.onlineCount || 0;

  return (
    <div
      className={
        styles.chatContent
      }
    >
      <div
        className={
          styles.header
        }
      >
        <div>
          <div
            className={
              styles.roomTitle
            }
          >
            {room?.name}
          </div>

          <div
            className={
              styles.roomDescription
            }
          >
            {
              room?.description
            }
          </div>

          <div
            className={
              styles.roomStats
            }
          >
            <span>
              🟢 {memberCount}{' '}
              thành viên
            </span>

            <span>•</span>

            <span>
              {onlineCount} đang
              online
            </span>
          </div>
        </div>

        <div
          className={
            styles.headerRight
          }
        >
          <BellOutlined />

          <PushpinOutlined
            onClick={
              handlePinRoom
            }
            style={{
              cursor:
                'pointer',
              fontSize: 18,
              color: isPinned
                ? '#faad14'
                : '#999',
            }}
          />

          <Dropdown
            menu={{
              items:
                menuItems,
            }}
            trigger={[
              'click',
            ]}
          >
            <MoreOutlined
              style={{
                cursor:
                  'pointer',
              }}
            />
          </Dropdown>

          <Button
            danger={joined}
            type={
              joined
                ? 'default'
                : 'primary'
            }
            onClick={
              handleJoin
            }
          >
            {joined
              ? 'Rời room'
              : 'Tham gia room'}
          </Button>
        </div>
      </div>

      <div
        className={
          styles.messages
        }
      >
        <div
          className={
            styles.today
          }
        >
          Hôm nay
        </div>

        {messages.length ===
        0 ? (
          <div
            style={{
              textAlign:
                'center',
              opacity: 0.5,
            }}
          >
            Chưa có tin nhắn
          </div>
        ) : (
          messages.map(
            (msg) => (
              <div
                key={msg.id}
                className={
                  styles.message
                }
              >
                {msg.bot ? (
                  <div
                    className={
                      styles.botAvatar
                    }
                  >
                    🤖
                  </div>
                ) : (
                  <Avatar
                    size={42}
                    src={
                      msg.avatar
                    }
                  />
                )}

                <div
                  className={
                    styles.messageBody
                  }
                >
                  <div
                    className={
                      styles.messageTop
                    }
                  >
                    <span
                      className={
                        styles.userName
                      }
                      style={{
                        color:
                          msg.bot
                            ? '#1677ff'
                            : msg.color,
                      }}
                    >
                      {msg.name}
                    </span>

                    {msg.bot && (
                      <span
                        className={
                          styles.botTag
                        }
                      >
                        BOT
                      </span>
                    )}

                    <span
                      className={
                        styles.time
                      }
                    >
                      {msg.time}
                    </span>
                  </div>

                  <div
                    className={
                      styles.messageText
                    }
                  >
                    {msg.content
                      ?.split('\n')
                      .map(
                        (
                          line,
                          index,
                        ) => (
                          <div
                            key={
                              index
                            }
                          >
                            {line}
                          </div>
                        ),
                      )}
                  </div>

                  {msg
                    .reactions
                    ?.length >
                    0 && (
                    <div
                      className={
                        styles.reactions
                      }
                    >
                      {msg.reactions.map(
                        (
                          reaction,
                        ) => (
                          <div
                            key={
                              reaction
                            }
                            className={
                              styles.reaction
                            }
                          >
                            {
                              reaction
                            }
                          </div>
                        ),
                      )}
                    </div>
                  )}
                </div>
              </div>
            ),
          )
        )}
      </div>

      <MessageInput
        sendMessage={
          sendMessage
        }
      />
    </div>
  );
}