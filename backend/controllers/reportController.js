import StockOut from "../models/StockOut.js";
import SparePart from "../models/SparePart.js";
import mongoose from "mongoose";

export async function dailyStockOutReport(req, res) {
  try {
    const date = req.query.date ? new Date(req.query.date) : new Date();
    const start = new Date(date.setHours(0,0,0,0));
    const end = new Date(date.setHours(23,59,59,999));

    const outs = await StockOut.find({
      stockOutDate: { $gte: start, $lte: end }
    }).populate("sparePart");

    res.json(outs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function dailyStockStatus(req, res) {
  try {
    // we compute for a date the total stock out per spare part that day
    const date = req.query.date ? new Date(req.query.date) : new Date();
    const start = new Date(date.setHours(0,0,0,0));
    const end = new Date(date.setHours(23,59,59,999));

    // aggregate stock out quantity per sparePart for the day
    const outs = await StockOut.aggregate([
      { $match: { stockOutDate: { $gte: start, $lte: end } } },
      { $group: {
          _id: "$sparePart",
          stockOutQuantity: { $sum: "$stockOutQuantity" }
      }}
    ]);

    // convert to map
    const outMap = {};
    outs.forEach(o => { outMap[o._id.toString()] = o.stockOutQuantity; });

    const allParts = await SparePart.find();

    const result = allParts.map(p => {
      const outQty = outMap[p._id.toString()] || 0;
      return {
        sparePartName: p.name,
        storedQuantity: p.quantity + outQty, // stored before today's out = current + today's out
        stockOutQuantity: outQty,
        remainingQuantity: p.quantity
      };
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export default { dailyStockOutReport, dailyStockStatus };
