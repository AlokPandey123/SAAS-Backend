const HomeBanner = require('../models/HomeBanner');
const { sendSuccess, sendError } = require('../utils/response');

class HomeController {
  async getBanners(req, res) {
    try {
      const filter = {};
      if (req.query.activeOnly !== 'false') filter.isActive = true;
      const banners = await HomeBanner.find(filter).sort({ order: 1, createdAt: 1 });
      sendSuccess(res, 'Banners fetched', banners);
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }

  async createBanner(req, res) {
    try {
      const { url, title, link, order } = req.body;
      if (!url) return sendError(res, 'Image URL is required', 400);
      const banner = await HomeBanner.create({ url, title, link, order });
      sendSuccess(res, 'Banner created successfully', banner, 201);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async updateBanner(req, res) {
    try {
      const { url, title, link, order, isActive } = req.body;
      const banner = await HomeBanner.findByIdAndUpdate(
        req.params.id,
        { url, title, link, order, isActive },
        { new: true, runValidators: true }
      );
      if (!banner) return sendError(res, 'Banner not found', 404);
      sendSuccess(res, 'Banner updated successfully', banner);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async deleteBanner(req, res) {
    try {
      const banner = await HomeBanner.findByIdAndDelete(req.params.id);
      if (!banner) return sendError(res, 'Banner not found', 404);
      sendSuccess(res, 'Banner deleted successfully', banner);
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }
}

module.exports = new HomeController();
