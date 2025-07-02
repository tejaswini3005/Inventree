import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  orderPlacedAt: {
    type: Date,
    default: Date.now,
    required: true
  },

  initiatedBy: {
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

  products: [
    {
      modelName: { type : mongoose.Schema.Types.ObjectId },
      quantity: { type: Number, required: true },
      receivedOn: { type: Date }, 
      expectedDate: { type: Date, required: true }
    }
  ],

  address: {
    type: String,
    required: true
  }
});

const OrderModel = mongoose.model("Order", OrderSchema);
export default OrderModel;

