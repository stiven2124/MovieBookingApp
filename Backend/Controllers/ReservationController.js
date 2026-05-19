const express = require('express');
const resService = require('../Services/ReservationService');
const verify = require('../Auth/authentication'); // Assuming this handles JWT
const router = express.Router();

// Make Reservation
router.post('/', verify, (req, res) => {
    const userId = req.user.id;
    // Updated to match theater variables
    const { showId, showTimeId, seatsCount } = req.body;
    
    resService.createReservation(userId, showId, showTimeId, seatsCount, (err, newReservation) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json(newReservation);
    });
});

// Update Reservation (e.g., changing number of seats)
router.put('/:resId', verify, (req, res) => {
    const resId = req.params.resId;
    const { seatsCount } = req.body;
    resService.updateReservation(resId, seatsCount, (err, updatedRes) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(updatedRes);
    });
});

// Delete Reservation
router.delete('/:resId', verify, (req, res) => {
    const resId = req.params.resId;
    resService.deleteReservation(resId, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Reservation cancelled successfully" });
    });
});

// Show User's Reservations
router.get('/user', verify, (req, res) => {
    const userId = req.user.id;
    resService.getReservations(userId, (err, list) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(list || [] );        
    });
});

module.exports = router;