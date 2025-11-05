import React, { createContext, useState, useEffect } from "react";
import { setAuthToken } from "../services/api";
import { connectSocket, disconnectSocket } from "../socket";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user") || "null"));

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
      setAuthToken(token);
      connectSocket(token); // conecta socket al iniciar sesión
    } else {
      localStorage.removeItem("token");
      setAuthToken(null);
      disconnectSocket();
    }
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  const login = (tkn, userObj) => {
    setToken(tkn);
    setUser(userObj);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
