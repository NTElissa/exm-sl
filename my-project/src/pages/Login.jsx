import React, { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      // Backend is session-based: cookies are stored automatically
      const res = await api.post("/auth/login", { username, password });

      // Optional: store logged-in flag in localStorage for frontend state
      localStorage.setItem("loggedIn", "true");

      // Redirect to dashboard
      navigate("/sparePart");

    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      setMsg(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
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
          required
        />
        <input
          className="w-full mb-6 p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className={`w-full font-bold py-3 rounded shadow-lg transition mb-4 text-white ${loading ? "bg-gray-400" : "bg-blue-600"}`}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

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
