import mongoose from "mongoose";

const SparePartSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String },
  quantity: { type: Number, required: true, default: 0 },
  unitPrice: { type: Number, required: true, default: 0 },
  totalPrice: { type: Number, required: true, default: 0 }
}, { timestamps: true });

export default mongoose.model("SparePart", SparePartSchema);
