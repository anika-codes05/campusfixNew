import { io } from 'socket.io-client';

let socket = null;

export function connectSocket(token) {
  if (socket) return socket;
  socket = io(import.meta.env.VITE_API_URL || '/', {
    auth: { token },
    transports: ['websocket', 'polling'],
  });
  return socket;
}

export function getSocket() {
  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}