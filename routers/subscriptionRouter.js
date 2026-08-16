const express = require ('express');
const router = express.Router();
const subscirptioncontroller = require ('../controllers/subscriptionController');

router.post ('subscribe' , subscirptioncontroller.subscribe);
router.delete('unsubscribe' , subscirptioncontroller.unsubscribe);
router.get ('getMySubscriptions' , subscirptioncontroller.getMySubscriptions);
router.get('getMySubscribers' , subscirptioncontroller.getMySubscribers);

module.exports = router;