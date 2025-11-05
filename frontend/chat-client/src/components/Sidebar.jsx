import React, { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

const Sidebar = ({ onSelectChat }) => {
  const { user } = useContext(AuthContext);
  const [chats, setChats] = useState([]);

  useEffect(() => {
  const loadChats = async () => {
    try {
      const res = await api.get(`/api/chats?userId=${user._id}`);
      setChats(res.data);
    } catch (error) {
      console.log("Error cargando chats", error);
    }
  };

  if (user) loadChats();
}, [user]);


  const getChatPartner = (chat) => {
    if (user.rol === "psicologo") {
      return chat.paciente?.nombre;
    }
    return chat.psicologo?.nombre;
  };

  return (
    <div style={{ width: 300, borderRight: "1px solid #ccc" }}>
      <h3>Chats de {user?.nombre}</h3>
      {chats.map(chat => (
        <div 
          key={chat._id} 
          style={{ padding: 8, cursor: "pointer" }} 
          onClick={() => onSelectChat(chat._id)}
        >
          <b>{getChatPartner(chat)}</b>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
