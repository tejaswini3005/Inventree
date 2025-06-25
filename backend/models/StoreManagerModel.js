import mongoose from "mongoose";
import { type } from "os";

const StoreManagerSchema = new mongoose.Schema({
    storeCode : String,
    username : String,
    password : String, 
    name : String,
    PhoneNo : Number,
    email : String,
    
});

const StoreManagerModel = mongoose.model("StoreManagerModel", StoreManagerSchema);
export default StoreManagerModel;
