import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function StockOut() {
  const [parts, setParts] = useState([]);
  const [sparePart, setSparePart] = useState("");
  const [qty, setQty] = useState(0);
  const [unitPrice, setUnitPrice] = useState(0);
  const [date, setDate] = useState("");
  const [outs, setOuts] = useState([]);

  useEffect(() => { load(); }, []);

  async function load() {
    const res = await api.get("/spareparts"); setParts(res.data);
    const r2 = await api.get("/stockout"); setOuts(r2.data);
  }

  async function submit(e) {
    e.preventDefault();
    await api.post("/stockout", { sparePart, stockOutQuantity: qty, stockOutUnitPrice: unitPrice, stockOutDate: date });
    setSparePart(""); setQty(0); setUnitPrice(0); setDate("");
    load();
  }

  async function remove(id) {
    await api.delete(`/stockout/${id}`);
    load();
  }

  return (
    <div className="container mx-auto p-4 grid md:grid-cols-2 gap-6">
      {/* Form */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-blue-700">Stock Out</h3>
        <form onSubmit={submit} className="space-y-4">
          <select
            className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-400"
            value={sparePart}
            onChange={e => setSparePart(e.target.value)}
          >
            <option value="">Select Spare Part</option>
            {parts.map(p => <option key={p._id} value={p._id}>{p.name} (Qty: {p.quantity})</option>)}
          </select>
          <input type="number" placeholder="Quantity" value={qty} onChange={e => setQty(e.target.value)}
            className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-400" />
          <input type="number" placeholder="Unit Price" value={unitPrice} onChange={e => setUnitPrice(e.target.value)}
            className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-400" />
          <input type="date" value={date} onChange={e => setDate(e.target.value)}
            className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-400" />
          <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded shadow-lg transition">Take Out</button>
        </form>
      </div>

      {/* Stock Out Table */}
      <div className="bg-white rounded-lg shadow-lg p-6 overflow-x-auto">
        <h3 className="text-xl font-semibold mb-4 text-blue-700">Stock Out Records</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-100">
              <th className="px-4 py-2 border">Part</th>
              <th className="px-4 py-2 border">Qty</th>
              <th className="px-4 py-2 border">Unit</th>
              <th className="px-4 py-2 border">Total</th>
              <th className="px-4 py-2 border">Date</th>
              <th className="px-4 py-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {outs.map(o => (
              <tr key={o._id} className="hover:bg-blue-50">
                <td className="px-4 py-2 border">{o.sparePart?.name}</td>
                <td className="px-4 py-2 border">{o.stockOutQuantity}</td>
                <td className="px-4 py-2 border">{o.stockOutUnitPrice}</td>
                <td className="px-4 py-2 border">{o.stockOutTotalPrice}</td>
                <td className="px-4 py-2 border">{new Date(o.stockOutDate).toLocaleDateString()}</td>
                <td className="px-4 py-2 border">
                  <button onClick={() => remove(o._id)} className="bg-red-500 hover:bg-red-700 text-white px-2 py-1 rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
