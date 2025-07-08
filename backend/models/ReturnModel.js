import mongoose from "mongoose";

const returnSchema = new mongoose.Schema({
  item: String,
  reason: String,
  quantity: Number,
  date: String,
  category: String, 
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  },
  managerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "StoreManagerModel"
  },
  staffId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "StaffModel" 
  }
});

const ReturnModel = mongoose.model("Return", returnSchema);
export default ReturnModel;
