const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const adminMiddleware = require('../middleware/adminMiddleware');

router.use(adminMiddleware);

// Dashboard
router.get('/dashboard', adminController.getDashboard);

// Bookings
router.get('/bookings', adminController.getAllBookings);
router.put('/bookings/:id/status', adminController.updateBookingStatus);
router.delete('/bookings/:id', adminController.deleteBooking);

// Products
router.get('/products', adminController.getAllProducts);
router.post('/products', adminController.createProduct);
router.put('/products/:id', adminController.updateProduct);
router.patch('/products/:id/toggle', adminController.toggleProductStatus);
router.delete('/products/:id', adminController.deleteProduct);

// Users
router.get('/users', adminController.getAllUsers);


module.exports = router;
