const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');


router.post('/signup', userController.signup);
//http://localhost:3001/api/users/signup
router.post('/login', userController.login);
//http://localhost:3001/api/users/login
router.get('/getprofile', userController.getProfile);
//http://localhost:3001/api/users/getprofile


module.exports = router;