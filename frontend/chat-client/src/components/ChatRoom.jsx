import React, { useEffect, useState, useContext } from "react";
import { getSocket } from "../socket";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

const ChatRoom = ({ chatId }) => {
  const { user } = useContext(AuthContext);
  const [mensajes, setMensajes] = useState([]);
  const [texto, setTexto] = useState("");

  useEffect(() => {
    if (!chatId) return;

    // cargar historial
    const load = async () => {
      try {
        const res = await api.get(`/api/messages/${chatId}`);
        setMensajes(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();

    // unirse a sala y escuchar
    const socket = getSocket();
    if (socket) {
      socket.emit("join_room", chatId);

      socket.on("receive_message", (msg) => {
        // msg puede venir en formato guardado en DB o el DTO que emites en backend
        setMensajes(prev => [...prev, msg]);
      });
    }

    return () => {
      if (socket) {
        socket.off("receive_message");
      }
    };

    
  }, [chatId]);

  const enviar = async () => {
    if (!texto.trim()) return;

    const payload = { 
      chatId, 
      remitente: user.id || user._id, 
      contenido: texto 
    };

    const socket = getSocket();
    if (socket) {
      socket.emit("send_message", payload);
    }

    try {
       await api.post("/api/messages", payload);
    } catch (err) {
      console.error("Error guardando mensaje:", err);
    }

    setTexto("");
  };


  return (
    <div style={{ flex: 1, padding: 20 }}>
      <div style={{ height: 400, overflowY: "auto", border: "1px solid #ddd", padding: 10 }}>
        {mensajes.map((m, i) => (
          <div key={m._id || i} style={{ marginBottom: 8 }}>
            <b>{m.remitente?.nombre || (m.remitente === (user.id || user._id) ? "Yo" : "Otro")}: </b>
            <span>{m.contenido}</span>
            <div style={{ fontSize: 11, color: "#666" }}>{new Date(m.fecha || m.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 10 }}>
        <input value={texto} onChange={e => setTexto(e.target.value)} style={{ width: "80%" }} />
        <button onClick={enviar}>Enviar</button>
      </div>
    </div>
  );
};

export default ChatRoom;
