const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const authMiddleware = require('../middleware/authMiddleware');

// All cart routes require authentication
router.use(authMiddleware);

router.get('/', cartController.getCart);
router.post('/add', cartController.addToCart);
router.delete('/item/:itemId', cartController.removeFromCart);
router.put('/item/:itemId', cartController.updateCartItemQuantity);
router.delete('/clear', cartController.clearCart);

module.exports = router;
