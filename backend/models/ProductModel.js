import mongoose from "mongoose";

    const ProductSchema = new mongoose.Schema({
        companyName : String,
        modelName : String,
        category : String,
        costPrice : Number,
        manufacturingDate : Date,
        dimensions : String
    });

const ProductModel = mongoose.model("ProductModel", ProductSchema);
export default ProductModel;

