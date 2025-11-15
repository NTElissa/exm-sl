import StockIn from "../models/StockIn.js";
import SparePart from "../models/SparePart.js";

export async function createStockIn(req, res) {
  try {
    const { sparePart: sparePartId, stockInQuantity, stockInDate } = req.body;
    if (!sparePartId || !stockInQuantity) return res.status(400).json({ message: "Missing fields" });

    const sp = await SparePart.findById(sparePartId);
    if (!sp) return res.status(404).json({ message: "Spare part not found" });

    const entry = new StockIn({
      sparePart: sparePartId,
      stockInQuantity,
      stockInDate: stockInDate ? new Date(stockInDate) : new Date()
    });
    await entry.save();

    // Update spare part quantity and totalPrice
    sp.quantity += Number(stockInQuantity);
    sp.totalPrice = sp.quantity * sp.unitPrice;
    await sp.save();

    res.json(entry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export default { createStockIn };
