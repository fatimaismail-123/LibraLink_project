const express = require('express');
const router = express.Router();
const libraryController = require('../controllers/libraryController');

router.post('/signup', libraryController.singuplibrary);
//http://localhost:3001/api/library/signup
router.post('/login', libraryController.loginlibrary);
//http://localhost:3001/api/library/login
router.get('/getprofile', libraryController.getProfilelibrary);
//http://localhost:3001/api/library/getprofile


module.exports = router;