const express = require('express');
const router = express.Router();
const bookController = require ('../controllers/bookController');
const libraryController = require('../controllers/libraryController');

router.post('/addBook', libraryController.protectlibrary ,bookController.addBook);
//http://localhost:3001/api/books/addbook
router.patch('/updatebook',libraryController.protectlibrary,bookController.updatebook);

router.delete('/deletebook',libraryController.protectlibrary,bookController.deletebook);
router.get('/getbook', bookController.getBook);

module.exports = router;