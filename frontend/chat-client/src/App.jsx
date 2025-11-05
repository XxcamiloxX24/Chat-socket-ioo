import React, { useState, useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import Login from "./components/Login";
import Sidebar from "./components/Sidebar";
import ChatRoom from "./components/ChatRoom";

function AppShell() {
  const { user } = useContext(AuthContext);
  const [chatId, setChatId] = useState(null);

  if (!user) return <Login />;

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar onSelectChat={setChatId} />
      {chatId ? <ChatRoom chatId={chatId} /> : <div style={{ padding: 20 }}>Selecciona un chat</div>}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
