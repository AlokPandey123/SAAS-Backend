const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const authMiddleware = require('../middleware/authMiddleware');
const optionalAuthMiddleware = require('../middleware/optionalAuthMiddleware');

// Guest booking — links to user account if auth token is present
router.post('/guest', optionalAuthMiddleware, bookingController.createGuestBooking);

// All booking routes below require authentication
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
