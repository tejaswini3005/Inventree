import mongoose from 'mongoose';

const StoreManagerSchema = new mongoose.Schema({
  storeCode: String,
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  PhoneNo: { type: String, required: true },
  email: { type: String, required: true },
  status: { type: String, enum: ['pending', 'approved'], default: 'pending' },
  requestedStore: {
    name: String,
    address: String
  },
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
