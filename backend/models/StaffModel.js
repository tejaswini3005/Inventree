import mongoose from "mongoose";

const StaffSchema = new  mongoose.Schema({
    storeCode: String,
    username: String,
    password: String,
    name: String,
    PhoneNo: Number,
    email: String,
    tasks : [{
        description : String,
        assignedAt : Date,
        dueDate : Date
    }]
});

const StaffModel = mongoose.model("StaffModel", StaffSchema);
export default StaffModel;