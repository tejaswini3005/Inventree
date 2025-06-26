import mongoose from "mongoose";

const ReturnSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now,
    required: true
  },

  returnBy: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },

  storeId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },

  cost: {
    type: Number,
    required: true
  },

  completedOn: {
    type: Date 
  },

  address: {
    type: String,
    required: true
  },

  reason: {
    type: String,
    required: true
  },

  products: [
    {
      modelName: { type: String, required: true },
      quantity: { type: Number, required: true },
      receivedOn: { type: Date },
      expectedDate: { type: Date } 
    }
  ]
});

const ReturnModel = mongoose.model("Return", ReturnSchema);
export default ReturnModel;
