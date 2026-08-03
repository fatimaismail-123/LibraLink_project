const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const messageSchema = new mongoose.Schema({
    sendertype: {
        type: String,
        required: true,
        enum: ['user', 'library'],
        trim: true,
    },
    senderID: {
        type: Schema.Types.ObjectId,
        required: true,
        refPath: 'sendertype',
    },
    sender_model :{
        type: String,
        required: true,
        enum: ['user', 'library'],
    },
    recipenttype: {
        type: String,
        required: true,
        enum: ['user', 'library'],
        trim: true,
    },
    recipentID: {
        type: Schema.Types.ObjectId,
        required: true,
        refPath: 'recipenttype',
    },
    recipent_model :{
        type: String,
        required: true,
        enum: ['user', 'library'],
    },
    message: {
        type: String,
        required: true,
        trim: true,
    },
    isRead: {
        type: Boolean,
        default: false,
    },
},
{timestamps: true}
); 
    
const Message = mongoose.model('Message', messageSchema);
module.exports = Message;