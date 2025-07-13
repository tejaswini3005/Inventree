  import mongoose from 'mongoose';

  const StoreProductSchema = new mongoose.Schema({
    modelName: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ProductModel',
      required: true
    },
    quantity: { type: Number, required: true },
    quantitySold: { type: Number, default: 0 },
    lowerLimit: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['IN_STOCK', 'OUT_OF_STOCK', 'LOW_STOCK'],
      default: 'IN_STOCK'
    },
    category: { type: String },
    color: { type: String }
  });

  const StoreSchema = new mongoose.Schema({
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'StoreManagerModel',
      required: true
    },
    name: { type: String, required: true },
    address: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },

    staffs: [{ type: mongoose.Schema.Types.ObjectId }],
    products: [StoreProductSchema],
    orders: [{ order_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' } }],
    returns: [{ return_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Return' } }],
    customerReturns: [{ return_id: { type: mongoose.Schema.Types.ObjectId, ref: 'CustomerReturn' } }],
    notifications: [{ notification_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Notification' } }],
    logs: [{ logs_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Log' } }]
  });

  const StoreModel = mongoose.model('Store', StoreSchema);
  export default StoreModel;
