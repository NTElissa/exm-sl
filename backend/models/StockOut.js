import mongoose from "mongoose";

const StockOutSchema = new mongoose.Schema({
  sparePart: { type: mongoose.Schema.Types.ObjectId, ref: "SparePart", required: true },
  stockOutQuantity: { type: Number, required: true },
  stockOutUnitPrice: { type: Number, required: true },
  stockOutTotalPrice: { type: Number, required: true },
  stockOutDate: { type: Date, required: true }
}, { timestamps: true });

export default mongoose.model("StockOut", StockOutSchema);
