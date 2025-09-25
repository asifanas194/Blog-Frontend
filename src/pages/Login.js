import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/axios";
import "./Auth.css";
import { showSuccess, showError } from "../components/Toast";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

 const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await API.post("/auth/login", { username, password });
    localStorage.setItem("token", res.data.token);
    showSuccess("Login successful 🎉");
    navigate("/dashboard");
  } catch (err) {
    console.error(err);
    if (err.response?.data) {
      showError("Login failed: " + JSON.stringify(err.response.data));
    } else {
      showError("Login failed: " + err.message);
    }
  }
};

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
        <Link className="link" to="/register">
          Don't have an account? Register
        </Link>
      </div>
    </div>
  );
};

export default Login;
