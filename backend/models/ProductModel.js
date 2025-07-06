import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  companyName: String,
  modelName: String,
  category: String,
  costPrice: Number,
  manufacturingDate: Date,
  dimensions: String,

  quantity: {
    type: Number,
    required: true,
    default: 1
  },

  storeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'StoreModel'
  }
});

const ProductModel = mongoose.model("ProductModel", ProductSchema);
export default ProductModel;
