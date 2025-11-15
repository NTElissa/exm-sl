import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Reports() {
  const [date, setDate] = useState("");
  const [outs, setOuts] = useState([]);
  const [status, setStatus] = useState([]);

  async function loadReports() {
    const d = date || new Date().toISOString().slice(0, 10);
    const r1 = await api.get(`/reports/stockout?date=${d}`);
    setOuts(r1.data);
    const r2 = await api.get(`/reports/stockstatus?date=${d}`);
    setStatus(r2.data);
  }

  useEffect(() => { loadReports(); }, []);

  return (
    <div className="container mx-auto p-4 space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-6 flex items-center gap-4">
        <input type="date" value={date} onChange={e => setDate(e.target.value)}
          className="p-3 border rounded focus:ring-2 focus:ring-blue-400" />
        <button onClick={loadReports} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded shadow-lg transition">Load Reports</button>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 overflow-x-auto">
        <h3 className="text-xl font-semibold mb-4 text-blue-700">Daily Stock Out Report</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-100">
              <th className="px-4 py-2 border">Part</th>
              <th className="px-4 py-2 border">Qty</th>
              <th className="px-4 py-2 border">Unit</th>
              <th className="px-4 py-2 border">Total</th>
              <th className="px-4 py-2 border">Date</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 overflow-x-auto">
        <h3 className="text-xl font-semibold mb-4 text-blue-700">Daily Stock Status Report</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-100">
              <th className="px-4 py-2 border">Part</th>
              <th className="px-4 py-2 border">Stored</th>
              <th className="px-4 py-2 border">Stock Out</th>
              <th className="px-4 py-2 border">Remaining</th>
            </tr>
          </thead>
          <tbody>
            {status.map(s => (
              <tr key={s._id} className="hover:bg-blue-50">
                <td className="px-4 py-2 border">{s.sparePart?.name}</td>
                <td className="px-4 py-2 border">{s.stored}</td>
                <td className="px-4 py-2 border">{s.stockOut}</td>
                <td className="px-4 py-2 border">{s.remaining}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
