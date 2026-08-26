const Library = require('../models/librarySchema');
const validator = require('validator');
const jwt = require('jsonwebtoken');
const {promisify} = require('util');
const bcrypt = require('bcrypt');

const signToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    }); 
}
const createSendToken = (libraryDoc, statusCode, res) => {
    const token = signToken(libraryDoc._id);
    res.status(statusCode).json({
        status: 'success',
        token,
        data: {
            library: libraryDoc
        }
    });
}



exports.singupLibrary = async (req, res) => {
    try{
        const emailcheck = await Library.findOne({email: req.body.email});
        if(emailcheck) {
            return res.status (409).json({message: 'Email already exists'});
        }
        if(!validator.isEmail(req.body.email)) {
            return res.status(400).json({message: 'please enter a valid email'});
        }
        if (req.body.password !== req.body.passwordConfirm) {
            return res.status(400).json({message: 'Password and confirm password do not match'});
        }

        const newLibrary = await Library.create({
            name: req.body.name,
            email: req.body.email,
            phonenumber: req.body.phonenumber,
            location:req.body.location,
            password: req.body.password,
            role:'library',
        });
        createSendToken(newLibrary, 201, res);

    }catch(err) {
        res.status(400).json({message: err.message});
        console.log(err);
    }
}

exports.loginLibrary = async (req, res) => {
    try{
        const {email, password} = req.body;
        const library = await Library.findOne({email: email});

        if(!library) {
            return res.status(404).json({message: 'library not found'});
        }
        if(!(await bcrypt.compare(password, library.password))) {
            return res.status(401).json({message: 'Incorrect email or password'});
        }
        createSendToken(library, 200, res);
    }catch(err) {
        res.status(400).json({message: err.message});
        console.log(err);
    }
}

exports.protectlibrary = async (req, res, next) => {
    try{
        let token;
        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }
        if(!token) {
            return res.status(401).json({message: 'You are not logged in! Please log in to get access'});
        }
        const decoded =await promisify(jwt.verify)(token,process.env.JWT_SECRET);
        const currentLibrary = await Library.findById(decoded.id);

        if(!currentLibrary) {
            return res.status(401).json({message: 'The library belonging to this token does no longer exist'});
        }
        if(currentLibrary.changedPasswordAfter && currentLibrary.changedPasswordAfter(decoded.iat)) {
            return res.status(401).json({message: ' Please log in again'});
        }
        req.library = currentLibrary;
    next();

    }catch(err) {
        res.status(401).json({message: 'You are not logged in! Please log in to get access'});
    }
}

exports.getProfilelibrary = async (req, res) => {
    try{
        const library = await library.findById(req.library._id);
        if(!library) {
            return res.status(404).json({message: 'library not found'});
        }
        res.status(200).json({message: 'library profile retrieved successfully', library});

    }catch(err) {
        res.status(400).json({message: err.message});
        console.log(err);
    }
};


