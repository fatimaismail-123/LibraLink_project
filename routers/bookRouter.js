const express = require('express');
const router = express.Router();
const bookController = require ('../controllers/bookController')

router.post('/addBook',bookController.addBook);
//http://localhost:3001/api/books/addbook
router.patch('/updatebook',bookController.updatebook);

router.delete('/deletebook',bookController.deletebook);
router.get('/getbook', bookController.getBook);

module.exports = router;