import React, { useState, useContext } from "react";
import api, { setAuthToken } from "../services/api";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handle = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/auth/login", { email, password });
      const { token, usuario } = res.data;
      setAuthToken(token);
      login(token, usuario); // guarda en context y localStorage
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Error al iniciar sesión");
    }
  };

  return (
    <form onSubmit={handle}>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit">Entrar</button>
    </form>
  );
};

export default Login;
