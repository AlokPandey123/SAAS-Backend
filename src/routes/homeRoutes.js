const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');

// Public
router.get('/banners', homeController.getBanners);

// Admin
router.post('/banners', homeController.createBanner);
router.put('/banners/:id', homeController.updateBanner);
router.delete('/banners/:id', homeController.deleteBanner);

module.exports = router;
