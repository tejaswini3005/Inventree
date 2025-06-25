import mongoose from "mongoose";
import { type } from "os";

const LogsSchema = new mongoose.Schema({
    description: String,
    action: {
        type: String,
        required: true,
        enum: [
            'ADD_PRODUCT',
            'UPDATE_PRODUCT',
            'DELETE_PRODUCT',
            'RESTOCK',
            'PLACE_ORDER',
            'LOGIN',
            'LOGOUT',
            'CREATE_USER',
            'UPDATE_PROFILE',
            'APPROVE_REQUEST',
            'DELETE_ORDER',
            'ERROR',
            'OTHER'
        ]
    },
    targetUsers : {
        type : mongoose.Schema.Types.ObjectId
    },
    performedBy : mongoose.Schema.Types.ObjectId,
    affectedResource : String,
    timeStamp : Date  
});

const LogsModel = mongoose.model("LogsModel", LogsSchema);
export default LogsModel;