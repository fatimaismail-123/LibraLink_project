const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const bcrypt = require('bcrypt');

const workshopSchema = new mongoose.Schema({
    libraryId: {
        type: Schema.Types.ObjectId,
        ref: 'Library',
        required: [true, 'Library ID is required'],
    },
    name:{
        type: String,
        required: [true, 'Workshop name is required'],
        minLength: 3,
        trim: true,
    },
    description:{
        type: String,
        required: [true, 'Workshop description is required'],
        minLength: 10,
        trim: true,
    },
    tags:{
        type: [String],
        default: [],
        trim: true,
    },
    date:{
        type: Date,
        required: [true, 'Workshop date is required'],  
    },
    location:{
        type: String,
        required: [true, 'Workshop location is required'],
        trim: true,
    },
    image:{
        type: String,
        default:"",
    },
    capacity:{
        type: Number,
        required:true,
    },
    price:{
        type: Number,
    },
    
},
{timestamps: true}
);

const Workshop = mongoose.model('Workshop', workshopSchema);
module.exports = Workshop;