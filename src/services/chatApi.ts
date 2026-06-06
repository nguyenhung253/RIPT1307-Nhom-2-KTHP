import request from './request';

export const chatApi = {
  listRooms(params?: { page?: number; limit?: number }) {
    return request.get('/chat/rooms', { params });
  },

  createRoom(payload: { type: 'DIRECT' | 'GROUP'; name?: string; memberIds: string[] }) {
    return request.post('/chat/rooms', payload);
  },

  getMessages(roomId: string, params?: { page?: number; limit?: number }) {
    return request.get(`/chat/rooms/${roomId}/messages`, { params });
  },

  sendMessage(roomId: string, payload: { content: string }) {
    return request.post(`/chat/rooms/${roomId}/messages`, payload);
  },

  markRead(roomId: string) {
    return request.patch(`/chat/rooms/${roomId}/read`);
  },

  deleteMessage(roomId: string, messageId: string) {
    return request.delete(`/chat/rooms/${roomId}/messages/${messageId}`);
  },
};

export default chatApi;
