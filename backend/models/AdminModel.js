import mongoose from 'mongoose';

const AdminSchema = new mongoose.Schema({
    username : {
        type : String
    },

    password : {
        type : String
    }
});

const AdminModel = mongoose.model("AdminModel", AdminSchema);
export default AdminModel;