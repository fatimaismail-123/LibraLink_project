const express = require ('express');
const router = express.Router();
const workshopController = require ('../controllers/workshopController');

router.post('/createWorkshop', workshopController.createWorkshop);


router.patch('/updateWorkshop', workshopController.updateWorkshop);

router.delete('/deleteWorkshop', workshopController.deleteWorkshop);
router.get('getWorkshops' , workshopController.getWorkshops);




module.exports = router;