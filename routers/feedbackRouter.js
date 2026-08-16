const express = require ('express') ;
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');

router.post('createFeedback',feedbackController.createFeedback);

router.get('getFeedbackForBook' ,feedbackController.getFeedbackForBook);
router.get('FeedbackForWorkshop' ,feedbackController.getFeedbackForWorkshop);
router.delete('deleteFeedback' ,feedbackController.deleteFeedback);

module.exports = router;