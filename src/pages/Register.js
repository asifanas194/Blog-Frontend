import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/axios";
import "./Auth.css";
import { showSuccess, showError } from "../components/Toast";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

const handleRegister = async (e) => {
  e.preventDefault();
  try {
    await API.post("/auth/register", { username, email, password });
    showSuccess("✅ Registration successful. Please login.");
    navigate("/login");
  } catch (err) {
    console.error(err);
    showError(err.response?.data || "Registration failed!");
  }
};

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Register</button>
        </form>
        <Link className="link" to="/login">
          Already have an account? Login
        </Link>
      </div>
    </div>
  );
};

export default Register;
