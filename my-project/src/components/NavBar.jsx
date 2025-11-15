import React from "react";
import { Link } from "react-router-dom";

export default function NavBar({ onLogout }) {
  return (
    <nav className="bg-blue-600 shadow-lg">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-white font-bold text-xl hover:text-yellow-300 transition">SmartPark SIMS</Link>
          <Link to="/" className="text-white hover:text-yellow-300 transition">Spare Parts</Link>
          <Link to="/stockin" className="text-white hover:text-yellow-300 transition">Stock In</Link>
          <Link to="/stockout" className="text-white hover:text-yellow-300 transition">Stock Out</Link>
          <Link to="/reports" className="text-white hover:text-yellow-300 transition">Reports</Link>
        </div>
        <div>
          <button onClick={onLogout} className="bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded shadow transition">Logout</button>
        </div>
      </div>
    </nav>
  );
}
