const express = require('express');
const router = express.Router();
const libraryController = require('../controllers/libraryController');

router.post('/signup', libraryController.singupLibrary);
//http://localhost:3001/api/Library/signup
router.post('/login', libraryController.loginLibrary);
//http://localhost:3001/api/Library/login
router.get('/getprofilelibrary' ,libraryController.getProfilelibrary);

module.exports = router;