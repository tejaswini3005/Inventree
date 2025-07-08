import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  description: { type: String, required: true },
  assignedAt: { type: Date, default: Date.now },
  dueDate: { type: Date, required: true },
  status: {
    type: String,
    enum: ['pending', 'completed'],
    default: 'pending'
  }
});

const StaffSchema = new mongoose.Schema({
  storeCode: { type: String },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  PhoneNo: { type: Number },
  email: { type: String, required: true, unique: true },
  tasks: [TaskSchema],
  storeid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Store',
    required: true
  },
  verified: {
    type: Boolean,
    default: false
  },

  notifications : [{
    type : mongoose.Schema.Types.ObjectId
  }]
});

const StaffModel = mongoose.model("StaffModel", StaffSchema);
export default StaffModel;
