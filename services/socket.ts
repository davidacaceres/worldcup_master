
import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export const initSocket = (token: string): Socket => {
  // If we are in a dev environment with a separate backend port (e.g., 3000), 
  // we might need to specify the URL. For now assume relative path or same origin.
  // In CRA/Vite, we usually proxy /api, but socket.io needs explicit URL if ports differ.
  // Assuming same host/port for simplicity based on server structure.
  
  if (socket?.connected) return socket;

  socket = io({
    auth: { token },
    reconnection: true,
    reconnectionAttempts: 5,
    timeout: 5000, // Reduced timeout to fail faster if server is down
    transports: ['polling', 'websocket'] // Try polling first for better compatibility
  });

  socket.on('connect', () => {
    console.log('Connected to WebSocket');
  });

  socket.on('connect_error', (err) => {
    // Downgrade error to warning/debug to indicate offline mode support
    console.warn('Socket connection warning (Offline/Mock mode active):', err.message);
  });

  return socket;
};

export const getSocket = (): Socket | null => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
