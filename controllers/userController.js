const User = require('../models/userSchema');
const validator = require('validator');
const jwt = require('jsonwebtoken');
const {promisify} = require('util');
const bcrypt = require('bcrypt');

const signToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    }); 
}
const createSendToken = (userDoc, statusCode, res) => {
    const token = signToken(userDoc._id);
    userDoc.password = undefined;
    res.status(statusCode).json({
        status: 'success',
        token,
        data: {
            user: userDoc
        }
    });
}

exports.signup = async (req, res) => {
    try {
        const emailcheck = await User.findOne({email: req.body.email});
        if(emailcheck) {
            return res.status (409).json({message: 'Email already exists'});
        }
        if(!validator.isEmail(req.body.email)) {
            return res.status(400).json({message: 'please enter a valid email'});
        }
        if (req.body.password !== req.body.passwordConfirm) {
            return res.status(400).json({message: 'Password and confirm password do not match'});
        }
       
        const newUser = await User.create({
            fullName: req.body.fullName,
            email: req.body.email,
            phonenumber: req.body.phonenumber,
            password: req.body.password,
            role:'user',
        });

        createSendToken(newUser, 201, res);

    } catch (err) {
        res.status(400).json({message: err.message}); 
        console.log(err);
    }
}

exports.login = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user= await User.findOne({email: email});

        if(!user) {
            return res.status(404).json({message: 'user not found'});
        }

       if(!(await bcrypt.compare(password, user.password))) {
                   return res.status(401).json({message: 'Incorrect email or password'});
               } 

        createSendToken(user, 200, res);
    } catch (err) {
        res.status(500).json({message: err.message});
        console.log(err);
    }
};

exports.protect = async (req, res, next) => {
    try{
        let token;
        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }
        if(!token) {
            return res.status(401).json({message: 'You are not logged in'});
        }
        let decoded;
        try {
            decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);
        } catch(err) {
            if(err.name === 'TokenExpiredError') {
                return res.status(401).json({message: 'Token has expired. Please log in again'});
            } 
            else if(err.name === 'JsonWebTokenError') {
                return res.status(401).json({message: 'Invalid token.'});
            }
        }

        const currentUser = await User.findById(decoded.id);
        if(!currentUser) {
            return res.status(401).json({message: 'The user belonging to this token does no longer exist'});
        }

        if(currentUser.changedPasswordAfter(decoded.iat)) {
            return res.status(401).json
            ({message: 'User recently changed password! Please log in again'});
        }

        req.user = currentUser;
        next();
        
    } catch(err) {
        res.status(401).json({message: 'You are not logged in! Please log in to get access'});
    }
}

exports.getProfile = async (req, res) => {
    try{
        const User = await User.findById(req.user.id)
        .select('-password')
        .populate('library', 'email');

        if(!User) {
            return res.status(404).json({message: 'User not found'});
        }
        res.status(200).json({message: 'User profile retrieved successfully', user});
        
    }catch(err) {
        res.status(500).json({message: "error retrieving user profile"});
    }
};

exports.starthebook = async (req, res) => {
    try {
        const User = await User.findById(req.user.id)
        if(!User){
            return res.status(404).json ({
                message:"User not found"
            });
        }

        const Book = await Book.findById(req.params.id);
        if(!Book){
            return res.status(404).json({ message: 'Book not found' });
        }
        const alreadyStarred = User.starredbook.filter(
            (id)=>id.tostring() === Book._id.tostring()
        );
        if(alreadyStarred){
            User.starredbook = User.starredbook.filter(
                (id)=>id.tostring() !== Book._id.tostring()
            );
        }else {
            User.starredbook.push(Book._id);
        }
        await User.save();
        

    } catch (err) {
        res.status(500).json({ message: 'error starring the book' });
    }
};
