const express = require ('express');
const router = express.Router();
const workshopController = require ('../controllers/workshopController');
const libraryController = require('../controllers/libraryController');

router.post('/createWorkshop',libraryController.protectlibrary, workshopController.createWorkshop);
//http://localhost:3001/api/workshop/createWorkshop

router.patch('/updateWorkshop',libraryController.protectlibrary, workshopController.updateWorkshop);

router.delete('/deleteWorkshop',libraryController.protectlibrary, workshopController.deleteWorkshop);
router.get('getWorkshops' ,libraryController.protectlibrary, workshopController.getWorkshops);




module.exports = router;