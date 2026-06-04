import {
  CodeOutlined,
  PaperClipOutlined,
  PictureOutlined,
  SmileOutlined,
} from '@ant-design/icons';

import { Button, Input } from 'antd';
import { useState } from 'react';

import styles from './index.less';

interface Props {
  sendMessage: (content: string) => void;
}

export default function MessageInput({
  sendMessage,
}: Props) {
  const [message, setMessage] =
    useState('');

  const handleSend = () => {
    if (!message.trim()) return;

    sendMessage(message);

    setMessage('');
  };

  return (
    <div className={styles.inputWrapper}>
      <Input.TextArea
        rows={2}
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        onPressEnter={(e) => {
          if (!e.shiftKey) {
            e.preventDefault();

            handleSend();
          }
        }}
        placeholder="Nhập tin nhắn của bạn..."
        className={styles.input}
      />

      <div className={styles.toolbar}>
        <div className={styles.actions}>
          <SmileOutlined />
          <PictureOutlined />
          <PaperClipOutlined />
          <CodeOutlined />
        </div>

        <Button
          type="primary"
          shape="circle"
          onClick={handleSend}
        >
          ➤
        </Button>
      </div>
    </div>
  );
}