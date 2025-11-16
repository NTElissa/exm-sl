import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SparePart from "./pages/SparePart";
import StockIn from "./pages/StockIn";
import StockOut from "./pages/StockOut";
import Reports from "./pages/Reports";
import NavBar from "./components/NavBar";

export default function App() {
  // Define onLogout function if needed
  const onLogout = () => {
    // Clear user session or redirect to login
    console.log("User logged out");
    // Optional: redirect to login page
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen">
      <NavBar onLogout={onLogout} />
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/sparePart" element={<SparePart />} />
          <Route path="/stockin" element={<StockIn />} />
          <Route path="/stockout" element={<StockOut />} />
          <Route path="/reports" element={<Reports />} />
          {/* Redirect unknown routes to home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}
