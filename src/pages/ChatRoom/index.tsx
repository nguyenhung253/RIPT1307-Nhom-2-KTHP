import ChatContent from './components/ChatContent';
import RoomInfo from './components/RoomInfo';
import RoomSidebar from './components/RoomSidebar';

import { history, useModel } from '@umijs/max';
import { Alert, Button, Result } from 'antd';
import { useEffect } from 'react';

import styles from './index.less';

export default function ChatRoomPage() {
  const model = useModel('chatRoom.chatRoom');
  const { user } = useModel('auth.auth');

  // Redirect nếu chưa login
  useEffect(() => {
    if (!user) {
      history.push('/login');
    }
  }, [user]);

  // Kiểm tra email verification
  const isEmailVerified =
    user && (user.emailVerified === true || user.emailVerifiedAt);

  // Nếu chưa verify email, hiển thị thông báo
  if (user && !isEmailVerified) {
    return (
      <div className={styles.wrapper}>
        <Result
          status="warning"
          title="Vui lòng xác thực email"
          subTitle="Bạn cần xác thực email trước khi có thể truy cập Chat Room. Vui lòng kiểm tra email của bạn và làm theo hướng dẫn."
          extra={[
            <Button type="primary" key="home" onClick={() => history.push('/')}>
              Về trang chủ
            </Button>,
            <Button key="profile" onClick={() => history.push('/profile')}>
              Xem Profile
            </Button>,
          ]}
        >
          <Alert
            message="Làm thế nào để xác thực email?"
            description={
              <div>
                <p>1. Kiểm tra hộp thư email của bạn (kể cả thư mục spam)</p>
                <p>2. Tìm email từ QStack với tiêu đề "Xác thực email"</p>
                <p>3. Click vào link xác thực trong email</p>
                <p>
                  4. Sau khi xác thực thành công, bạn có thể truy cập Chat Room
                </p>
              </div>
            }
            type="info"
            showIcon
            style={{ textAlign: 'left', marginTop: 24 }}
          />
        </Result>
      </div>
    );
  }

  // Nếu chưa login, return null (sẽ redirect ở useEffect)
  if (!user) {
    return null;
  }

  return (
    <div className={styles.wrapper}>
      <RoomSidebar
        rooms={model.rooms}
        myRooms={model.myRooms}
        pinnedRooms={model.pinnedRooms}
        viewMode={model.viewMode}
        selectedRoom={model.selectedRoom}
        setViewMode={model.setViewMode}
        setSelectedRoom={model.setSelectedRoom}
        createRoom={model.createRoom}
      />

      <ChatContent
        room={model.selectedRoom}
        myRooms={model.myRooms}
        messages={model.messages}
        joinRoom={model.joinRoom}
        leaveRoom={model.leaveRoom}
        pinRoom={model.pinRoom}
        deleteRoom={model.deleteRoom}
        sendMessage={model.sendMessage}
      />

      <RoomInfo room={model.selectedRoom} />
    </div>
  );
}
