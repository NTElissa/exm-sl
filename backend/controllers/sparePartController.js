import SparePart from "../models/SparePart.js";

export async function createSparePart(req, res) {
  try {
    const { name, category, quantity = 0, unitPrice = 0 } = req.body;
    const totalPrice = quantity * unitPrice;
    const sp = new SparePart({ name, category, quantity, unitPrice, totalPrice });
    await sp.save();
    res.json(sp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function listSpareParts(req, res) {
  try {
    const parts = await SparePart.find().sort({ name: 1 });
    res.json(parts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export default { createSparePart, listSpareParts };
