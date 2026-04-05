const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Public routes
router.get('/', productController.getAllProducts);
router.get('/trending', productController.getTrendingProducts);
router.get('/search', productController.searchProducts);
router.get('/category/:category', productController.getProductsByCategory);
router.get('/category/:category/:subCategory', productController.getProductsBySubCategory);
router.get('/id/:id', productController.getProductById);
router.get('/slug/:slug', productController.getProductBySlug);

// Admin routes (add authentication later if needed)
router.post('/', productController.createProduct);
router.put('/id/:id', productController.updateProduct);
router.delete('/id/:id', productController.deleteProduct);

module.exports = router;
