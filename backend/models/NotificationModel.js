import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema({
    message : String,
    type : String,
    targetUsers : {
        type : String,
        default : 'INFO',
        enum : [
            'INFO',
            'WARNING',
            'ERROR',
            'SUCCESS'
        ]
    },
    createdAt : Date,
    expiresAt : Date
});

const NotificationModel = mongoose.model("NotificationModel", NotificationSchema);
export default NotificationModel;

