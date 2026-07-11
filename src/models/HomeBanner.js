const mongoose = require('mongoose');

const HomeBannerSchema = new mongoose.Schema(
  {
    url: { type: String, required: [true, 'Image URL is required'], trim: true },
    title: { type: String, default: '', trim: true },
    link: { type: String, default: '', trim: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('HomeBanner', HomeBannerSchema);
