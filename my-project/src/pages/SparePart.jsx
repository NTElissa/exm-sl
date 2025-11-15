import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function SparePart() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [unitPrice, setUnitPrice] = useState(0);
  const [list, setList] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await api.get("/spareparts");
    setList(res.data);
  }

  async function submit(e) {
    e.preventDefault();
    await api.post("/spareparts", { name, category, quantity, unitPrice });
    setName(""); setCategory(""); setQuantity(0); setUnitPrice(0);
    load();
  }

  return (
    <div className="container mx-auto p-4 grid md:grid-cols-2 gap-6">
      {/* Add Spare Part Form */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-blue-700">Add Spare Part</h3>
        <form onSubmit={submit} className="space-y-4">
          <input
            className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <input
            className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Category"
            value={category}
            onChange={e => setCategory(e.target.value)}
          />
          <input
            className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Quantity"
            type="number"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
          />
          <input
            className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Unit Price"
            type="number"
            value={unitPrice}
            onChange={e => setUnitPrice(e.target.value)}
          />
          <button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded shadow-lg transition">Add Spare Part</button>
        </form>
      </div>

      {/* Spare Parts List */}
      <div className="bg-white rounded-lg shadow-lg p-6 overflow-x-auto">
        <h3 className="text-xl font-semibold mb-4 text-blue-700">Spare Parts List</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-100">
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Category</th>
              <th className="px-4 py-2 border">Quantity</th>
              <th className="px-4 py-2 border">Unit Price</th>
              <th className="px-4 py-2 border">Total Price</th>
            </tr>
          </thead>
          <tbody>
            {list.map(p => (
              <tr key={p._id} className="hover:bg-blue-50">
                <td className="px-4 py-2 border">{p.name}</td>
                <td className="px-4 py-2 border">{p.category}</td>
                <td className="px-4 py-2 border">{p.quantity}</td>
                <td className="px-4 py-2 border">{p.unitPrice}</td>
                <td className="px-4 py-2 border">{p.totalPrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
