import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function StockIn() {
  const [parts, setParts] = useState([]);
  const [sparePart, setSparePart] = useState("");
  const [qty, setQty] = useState(0);
  const [date, setDate] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await api.get("/spareparts");
    setParts(res.data);
  }

  async function submit(e) {
    e.preventDefault();
    await api.post("/stockin", { sparePart, stockInQuantity: qty, stockInDate: date });
    setSparePart(""); setQty(0); setDate("");
  }

  return (
    <div className="container mx-auto p-4 max-w-md">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-blue-700">Stock In</h3>
        <form onSubmit={submit} className="space-y-4">
          <select
            value={sparePart}
            onChange={e => setSparePart(e.target.value)}
            className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Select Spare Part</option>
            {parts.map(p => (
              <option key={p._id} value={p._id}>{p.name} (Current Qty: {p.quantity})</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Quantity"
            value={qty}
            onChange={e => setQty(e.target.value)}
            className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-400"
          />
          <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded shadow-lg transition">Add Stock</button>
        </form>
      </div>
    </div>
  );
}
