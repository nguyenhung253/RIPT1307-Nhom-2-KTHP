import { MessageOutlined, TeamOutlined } from '@ant-design/icons';
import { history } from '@umijs/max';
import { Avatar, Typography } from 'antd';
import styles from './index.less';

const { Title, Text } = Typography;

const rooms = [
  {
    id: 'frontend',
    name: 'Frontend Developers',
    description: 'React, Vue, Angular, UI/UX',
    members: 1203,
    online: 231,
    color: '#5488c7',
  },
  {
    id: 'backend',
    name: 'Backend Developers',
    description: 'NodeJS, Java, API, Database',
    members: 980,
    online: 142,
    color: '#13c2c2',
  },
  {
    id: 'security',
    name: 'Cyber Security',
    description: 'Pentest, CTF, Networking',
    members: 721,
    online: 89,
    color: '#722ed1',
  },
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    description: 'LLM, Deep Learning, Python',
    members: 1450,
    online: 302,
    color: '#eb2f96',
  },
];

export default function ChatRoomListPage() {
  return (
    <div className={styles.container}>
      {/* HEADER */}
      <div className={styles.header}>
        <Title level={2}>Phòng chat</Title>
        <Text className={styles.subtitle}>
          Tham gia các cộng đồng công nghệ trên QStack
        </Text>
      </div>

      {/* LIST */}
      <div className={styles.list}>
        {rooms.map((room) => (
          <div
            key={room.id}
            className={styles.roomCard}
            onClick={() => history.push(`/chatroom/${room.id}`)}
            style={{ width: '100%' }}
          >
            {/* LEFT SIDE */}
            <div className={styles.left}>
              <Avatar size={50} style={{ background: room.color }}>
                {room.name.charAt(0)}
              </Avatar>

              <div className={styles.info}>
                <Title level={5} className={styles.roomName}>
                  {room.name}
                </Title>

                <Text className={styles.description}>
                  {room.description}
                </Text>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className={styles.right}>
              <span>
                <TeamOutlined /> {room.members}
              </span>

              <span>
                <MessageOutlined /> {room.online} online
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}