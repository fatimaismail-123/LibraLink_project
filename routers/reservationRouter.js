const express = require ('express');
const router = express.Router();
const reservationController = require ('../controllers/reservationController');
const userController = require('../controllers/userController');
const libraryController =require ('../controllers/libraryController');


router.post ('/createReservation' ,userController.protect, reservationController.createReservation);
//http://localhost:3001/api/reservation/createReservation
router.get('/getMyReservations', userController.protect,reservationController.getMyReservations);

router.get('/getLibrayReservation', libraryController.protectlibrary,reservationController.getLibraryReservations);

router.patch('/acceptReservation' , libraryController.protectlibrary,reservationController.acceptReservation);

router.patch('/declineReservation' ,libraryController.protectlibrary, reservationController.declineReservation);

router.delete('/cancelReservation',userController.protect, reservationController.cancelReservation);

module.exports= router;