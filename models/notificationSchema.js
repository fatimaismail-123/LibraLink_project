const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const notificationSchema = new mongoose.Schema({
    recipientType: {
        type: String,
        required: [true, 'Recipient type is required'],
        enum: ['user', 'library'],
        trim: true,
    },
    recipientID: {
        type: Schema.Types.ObjectId,
        required: [true, 'Recipient ID is required'],
        refPath: 'recipientType',
    },
    recipent_type:{
        type: String,
        required: [true, 'Recipient type is required'],
        enum: ['user', 'library'],
    },
    type: {
        type: String,
        required:true ,
        enum: ["reservation_made",
        "reservation_accepted",
        "book_pickup_reminder",
        "due_date_reminder",
        "workshop_reminder",
    ],
    },
    message: {
        type: String,
        required:true,
    },
    itemtype: {
        type: String,
        enum: ["book", "workshop"],
    },
    itemID: {
        type: Schema.Types.ObjectId,
        refPath: 'itemtype',
    },
    related_reservationID: {
        type: Schema.Types.ObjectId,
        ref: 'Reservation',
    },
    isRead: {
        type: Boolean,
        default: false,
    },
},
{timestamps: true}
);
const Notification = mongoose.model('Notification', notificationSchema);
module.exports = Notification;

    
