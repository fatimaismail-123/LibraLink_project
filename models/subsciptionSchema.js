const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const subscriptionSchema = new mongoose.Schema({
    userID:{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    libraryID:{
        type: Schema.Types.ObjectId,
        ref: 'Library',
        required: true,
    },
},
{timestamps: true}
);
subscriptionSchema.index({ userID: 1, libraryID: 1 }, { unique: true });

const Subscription = mongoose.model('Subscription', subscriptionSchema);
module.exports = Subscription;