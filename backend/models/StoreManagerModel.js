// import mongoose from "mongoose";

// const StoreManagerSchema = new mongoose.Schema({
//     storeCode : String,
//     username : String,
//     password : String, 
//     name : String,
//     PhoneNo : Number,
//     email : String,
//     storeid : {
//         type : mongoose.Schema.Types.ObjectId
//     },
//     staff : [{
//         type : mongoose.Schema.Types.ObjectId
//     }]
// });

// const StoreManagerModel = mongoose.model("StoreManagerModel", StoreManagerSchema);
// export default StoreManagerModel;

// ✅ StoreManagerModel.js
import mongoose from 'mongoose';

const StoreManagerSchema = new mongoose.Schema({
  storeCode: String,
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  PhoneNo: { type: String, required: true },
  email: { type: String, required: true },
  storeid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Store',
  },
  staff: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Staff',
    },
  ],
});

const StoreManagerModel = mongoose.model('StoreManagerModel', StoreManagerSchema);
export default StoreManagerModel;
