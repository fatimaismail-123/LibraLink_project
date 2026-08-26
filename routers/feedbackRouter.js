const express = require ('express') ;
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const UserController = require('../controllers/userController');
const LibraryController = require ('../controllers/libraryController');

router.post('createFeedback',UserController.protect,feedbackController.createFeedback);

router.get('getFeedbackForBook' ,feedbackController.getFeedbackForBook);
router.get('FeedbackForWorkshop' ,feedbackController.getFeedbackForWorkshop);
router.delete('deleteFeedback' , UserController.protect,feedbackController.deleteFeedback);

module.exports = router;