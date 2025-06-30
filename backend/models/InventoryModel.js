import mongoose from "mongoose";

const InventorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  products: [
    {
      modelName: { type: mongoose.Schema.Types.ObjectId },
      quantity: { type: Number, required: true },
      status: {
        type: String,
        enum: ["IN_STOCK", "OUT_OF_STOCK", "LOW_STOCK"],
        default: "IN_STOCK",
      }, 
      color: String,
      category: String     
    }
  ],

  orders: [
    {
      order_id: {
        type: mongoose.Schema.Types.ObjectId,
      }
    }
  ],

  returns: [
    {
      return_id: {
        type: mongoose.Schema.Types.ObjectId,
      }
    }
  ],

  notifications: [
    {
      notification_id: {
        type: mongoose.Schema.Types.ObjectId,
      }
    }
  ],

  logs: [
    {
      logs_id: {
        type: mongoose.Schema.Types.ObjectId,
      }
    }
  ],

  createdAt: {
    type: Date,
    default: Date.now,
  },

  updatedAt: {
    type: Date,
    default: Date.now,
  }
});

const InventoryModel = mongoose.model("Inventory", InventorySchema);
export default InventoryModel;
