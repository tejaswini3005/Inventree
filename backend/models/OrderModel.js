import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
  orderPlacedAt: { type: Date, default: Date.now, required: true },
  initiatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'StoreManagerModel', required: true },
  storeId: { type: mongoose.Schema.Types.ObjectId, ref: 'StoreModel', required: true }, // ✅ fixed
  cost: { type: Number, required: true },
  address: { type: String, required: true },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Rejected', 'Delivered'],
    default: 'Pending'
  },
  deliveryStatus: {
    type: String,
    enum: ['Out for Delivery', 'Fulfilled'],
    default: 'Out for Delivery'
  },
  products: [
    {
      modelName: { type: mongoose.Schema.Types.ObjectId, ref: 'ProductModel' },
      quantity: { type: Number, required: true },
      expectedDate: { type: Date, required: true },
      receivedOn: { type: Date }
    }
  ]
});

const OrderModel = mongoose.model('Order', OrderSchema);
export default OrderModel;
