const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        minLength: 3,
        trim: true,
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
    password: {
        type: String,
        required: [true, 'Password is required'],
        unique: true,
        trim: true,
        minLength: 6,
    },
    role:{
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },

    hobbies:{
        type: [String],
        default: [],
        enum: ['reading', 'music', 'Art', 'photography', 'painting'],
        trim: true,
    },
    profilePicture:{
        type: String,
        default:"",
    },
   
    starredBooks: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Book',
        },
    ],
    feedback :[
        {
            type : Schema.Types.ObjectId,
            ref: 'feedback',
        },
    ],
    
},
{timestamps: true}
);

userSchema.pre('save', async function(next){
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

userSchema.methods.checkPassword = async function (candidatepassword, userPassword) 
{
   return await bcrypt.compare(candidatepassword, userPassword);
};


userSchema.methods.changedPasswordAfter = function(JWTTimestamp){
    if(this.passwordChangedAt){
        const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
        return JWTTimestamp < changedTimestamp;
    }
    return false;
};

const User = mongoose.model('User', userSchema);
module.exports = User;