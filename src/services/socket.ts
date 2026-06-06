import { io } from "socket.io-client";

const rawUrl =
  (process.env.QSTACK_API_URL as string) ||
  (process.env.REACT_APP_API_URL as string) ||
  'http://localhost:3000';

const SOCKET_URL = rawUrl.replace(/\/api\/v1\/?$/, '');

export const socket = io(SOCKET_URL, {
  transports: ["websocket"],
  auth: {
    token: localStorage.getItem("token"),
  },
  withCredentials: true,
  reconnection: true,
});