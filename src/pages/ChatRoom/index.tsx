import RoomSidebar from './components/RoomSidebar';
import ChatContent from './components/ChatContent';
import RoomInfo from './components/RoomInfo';

import { useChatRoomModel } from '@/models/useChatRoomModel';

import styles from './index.less';

export default function ChatRoomPage() {
  const model = useChatRoomModel();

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