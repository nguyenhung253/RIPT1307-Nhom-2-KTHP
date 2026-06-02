import {
  ArrowLeftOutlined,
  SendOutlined,
} from '@ant-design/icons';

import { history, useParams } from '@umijs/max';
import { Button, Card, Input, Typography } from 'antd';
import { useState } from 'react';

import styles from './index.less';

const { Title, Text } = Typography;

// map id -> name (frontend fake, backend sau thay)
const roomData: Record<
  string,
  { name: string; members: number }
> = {
  frontend: {
    name: 'Frontend Developers',
    members: 1203,
  },
  backend: {
    name: 'Backend Developers',
    members: 980,
  },
  security: {
    name: 'Cyber Security',
    members: 721,
  },
  ai: {
    name: 'AI & Machine Learning',
    members: 1450,
  },
};

export default function ChatRoomPage() {
  const params = useParams();
  const roomId = params.id as string;

  const room = roomData[roomId];

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<
    { text: string; mine: boolean }[]
  >([]);

  const handleSend = () => {
    if (!message.trim()) return;

    setMessages((prev) => [
      ...prev,
      { text: message, mine: true },
    ]);

    setMessage('');
  };

  return (
    <div className={styles.layout}>
      {/* HEADER */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={() => history.push('/chatroom')}
            className={styles.backButton}
          >
            Quay lại
          </Button>

          <div>
            <Title level={4} style={{ margin: 0 }}>
              {room?.name || 'Chat Room'}
            </Title>

            <Text type="secondary">
              {room?.members || 0} thành viên đang hoạt động
            </Text>
          </div>
        </div>
      </div>

      {/* MESSAGES */}
      <div className={styles.messages}>
        {messages.length === 0 ? (
          <div style={{ color: '#999', textAlign: 'center' }}>
            Chưa có tin nhắn nào trong phòng này
          </div>
        ) : (
          messages.map((msg, i) => (
            <div
              key={i}
              className={`${styles.messageRow} ${
                msg.mine ? styles.mine : ''
              }`}
            >
              <div className={styles.messageBubble}>
                <div className={styles.messageUser}>
                  {msg.mine ? 'You' : 'User'}
                </div>
                {msg.text}
              </div>
            </div>
          ))
        )}
      </div>

      {/* INPUT */}
      <div className={styles.inputArea}>
        <Input
          size="large"
          placeholder="Nhập tin nhắn..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onPressEnter={handleSend}
        />

        <Button
          type="primary"
          icon={<SendOutlined />}
          size="large"
          onClick={handleSend}
        >
          Gửi
        </Button>
      </div>
    </div>
  );
}