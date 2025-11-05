// src/socket.js
import { io } from "socket.io-client";

let socket = null;

export const connectSocket = (token) => {
  if (!socket) {
    socket = io(import.meta.env.VITE_API_URL ?? "http://localhost:4000", {
      auth: { token },            // enviamos JWT en handshake
      transports: ["websocket"],
    });
  } else {
    // si ya existe, reautenticar (opcional)
    socket.auth = { token };
    socket.connect();
  }
  return socket;
};

export const getSocket = () => socket;
export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
