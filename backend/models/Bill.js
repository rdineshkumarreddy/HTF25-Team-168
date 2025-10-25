import mongoose from "mongoose";

const billSchema = new mongoose.Schema({
  description: String,
  amount: Number,
  group: { type: mongoose.Schema.Types.ObjectId, ref: "Group" },
  paidBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Bill", billSchema);
