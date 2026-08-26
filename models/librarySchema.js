const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const bcrypt = require('bcrypt');
const validator = require('validator');
const jwt = require('jsonwebtoken');

const librarySchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'Library name is required'],
        unique: true,
        trim: true,
        minLength: 3,
    },
    email:{
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
    },
     phonenumber: {
        type: String,
        required: [true, 'Phone number is required'],
        unique: true,
        trim: true,
    },
    location:{
        type: String,
        required: [true, 'Location is required'],
        trim: true,
    },
     password: {
        type: String,
        required: [true, 'Password is required'],
        unique: true,
        trim: true,
        minLength: 6,
    },
    about:{
        type: String,
        default:"",
    },
    profilePicture:{
        type: String,
        default:"",
    },
},
{timestamps: true}
);

librarySchema.pre('save', async function(next){
    try{
    if(!this.isModified('password')){
        return next();
    }
    this.password = await bcrypt.hash(this.password, 10);
    this.passwordConfirm = undefined;
}catch(err){
    console.log(err);
}
});

librarySchema.methods.checkPassword = async function (candidatepassword, libraryPassword) 
{
   return await bcrypt.compare(candidatepassword, libraryPassword);
};

librarySchema.methods.changedPasswordAfter = function(JWTTimestamp){
    if(this.passwordChangedAt){
        const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
        return JWTTimestamp < changedTimestamp;
    }
    return false;
};


const Library = mongoose.model('Library', librarySchema);
module.exports = Library;