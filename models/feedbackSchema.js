const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const feedbackSchema = new mongoose.Schema({
    userID:{
        type: Schema.Types.ObjectId,    
    ref: 'User',
    required: true,
    },
    bookID:{
        type: Schema.Types.ObjectId,
        ref: 'Book',
        required: true,
    },
    libraryID:{
        type: Schema.Types.ObjectId,
        ref: 'Library',
        required: true,
    },
    workshopID:{
        type: Schema.Types.ObjectId,
        ref: 'Workshop',
        required: true,
    },
    rating:{
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    comment:{
        type: String,
        required: true, 
    },
},
{timestamps: true}
);
const Feedback = mongoose.model('Feedback', feedbackSchema);
module.exports = Feedback;