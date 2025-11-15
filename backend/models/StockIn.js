import mongoose from "mongoose";

const StockInSchema = new mongoose.Schema({
  sparePart: { type: mongoose.Schema.Types.ObjectId, ref: "SparePart", required: true },
  stockInQuantity: { type: Number, required: true },
  stockInDate: { type: Date, required: true }
}, { timestamps: true });

export default mongoose.model("StockIn", StockInSchema);
