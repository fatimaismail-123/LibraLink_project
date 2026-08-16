const express = require ('express');
const router = express.Router();
const reservationController = require ('../controllers/reservationController');

router.post ('/createReservation' , reservationController.createReservation);
router.get('/getMyReservations',reservationController.getMyReservations);
router.get('/getLibrayReservation',reservationController.getLibraryReservations);
router.patch('/acceptReservation' , reservationController.acceptReservation);
router.patch('/declineReservation' , reservationController.declineReservation);
router.delete('/cancelReservation', reservationController.cancelReservation);

module.exports= router;