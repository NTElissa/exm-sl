import React, { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom"; // import Link

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      await api.post("/auth/login", { username, password });
      onLogin();
      navigate("/"); // redirect to dashboard
    
    } catch (err) {
      setMsg(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300">
      <form onSubmit={submit} className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">Login</h2>
        {msg && <div className="mb-4 text-red-600 font-semibold text-center">{msg}</div>}
        
        <input
          className="w-full mb-4 p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />
        <input
          className="w-full mb-6 p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded shadow-lg transition mb-4">
          Login
        </button>

        {/* Link to registration page */}
        <p className="text-center text-gray-600">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 font-semibold hover:underline">
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}
