const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const authMiddleware = require('../middleware/authMiddleware');

// All booking routes require authentication
router.use(authMiddleware);

// User routes
router.post('/', bookingController.createBooking);
router.get('/user', bookingController.getUserBookings);
router.get('/:id', bookingController.getBookingById);
router.put('/:id', bookingController.updateBooking);
router.delete('/:id/cancel', bookingController.cancelBooking);

// Admin routes
router.get('/', bookingController.getAllBookings);
router.put('/:id/status', bookingController.updateBookingStatus);

module.exports = router;
