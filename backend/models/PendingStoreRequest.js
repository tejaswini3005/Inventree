import mongoose from 'mongoose';

const PendingStoreRequestSchema = new mongoose.Schema({
    managerName: String,
    username: String,
    password: String,
    phone: String,
    email: String,
    storeName: String,
    storeAddress: String,
    createdAt: { type: Date, default: Date.now }
});

const PendingStoreRequest = mongoose.model('PendingStoreRequest', PendingStoreRequestSchema);
export default PendingStoreRequest;
