import StockOut from "../models/StockOut.js";
import SparePart from "../models/SparePart.js";

export async function createStockOut(req, res) {
  try {
    const { sparePart: sparePartId, stockOutQuantity, stockOutUnitPrice, stockOutDate } = req.body;
    if (!sparePartId || !stockOutQuantity || !stockOutUnitPrice) return res.status(400).json({ message: "Missing fields" });

    const sp = await SparePart.findById(sparePartId);
    if (!sp) return res.status(404).json({ message: "Spare part not found" });

    if (sp.quantity < stockOutQuantity) return res.status(400).json({ message: "Insufficient stock" });

    const total = Number(stockOutQuantity) * Number(stockOutUnitPrice);
    const entry = new StockOut({
      sparePart: sparePartId,
      stockOutQuantity,
      stockOutUnitPrice,
      stockOutTotalPrice: total,
      stockOutDate: stockOutDate ? new Date(stockOutDate) : new Date()
    });
    await entry.save();

    // Update spare part quantity and totalPrice
    sp.quantity -= Number(stockOutQuantity);
    sp.totalPrice = sp.quantity * sp.unitPrice;
    await sp.save();

    res.json(entry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function getAllStockOut(req, res) {
  try {
    const list = await StockOut.find().populate("sparePart").sort({ stockOutDate: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function updateStockOut(req, res) {
  try {
    const id = req.params.id;
    const { stockOutQuantity, stockOutUnitPrice, stockOutDate } = req.body;
    const entry = await StockOut.findById(id);
    if (!entry) return res.status(404).json({ message: "Not found" });

    const sp = await SparePart.findById(entry.sparePart);
    if (!sp) return res.status(404).json({ message: "Spare part not found" });

    // revert previous effect
    sp.quantity += Number(entry.stockOutQuantity);

    // apply new effect
    entry.stockOutQuantity = Number(stockOutQuantity ?? entry.stockOutQuantity);
    entry.stockOutUnitPrice = Number(stockOutUnitPrice ?? entry.stockOutUnitPrice);
    entry.stockOutTotalPrice = entry.stockOutQuantity * entry.stockOutUnitPrice;
    entry.stockOutDate = stockOutDate ? new Date(stockOutDate) : entry.stockOutDate;

    // subtract new quantity
    if (sp.quantity < entry.stockOutQuantity) return res.status(400).json({ message: "Insufficient stock after update" });
    sp.quantity -= entry.stockOutQuantity;
    sp.totalPrice = sp.quantity * sp.unitPrice;

    await sp.save();
    await entry.save();

    res.json(entry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function deleteStockOut(req, res) {
  try {
    const id = req.params.id;
    const entry = await StockOut.findById(id);
    if (!entry) return res.status(404).json({ message: "Not found" });

    const sp = await SparePart.findById(entry.sparePart);
    if (!sp) return res.status(404).json({ message: "Spare part not found" });

    // revert effect
    sp.quantity += Number(entry.stockOutQuantity);
    sp.totalPrice = sp.quantity * sp.unitPrice;
    await sp.save();

    await entry.remove();
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export default { createStockOut, getAllStockOut, updateStockOut, deleteStockOut };
