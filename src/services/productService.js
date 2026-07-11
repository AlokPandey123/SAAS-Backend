const mongoose = require('mongoose');
const Product = require('../models/Product');

class ProductService {
  async getAllProducts(filters = {}) {
    const query = { isActive: true };

    if (filters.category) {
      query.category = filters.category;
    }

    if (filters.subCategory) {
      query.subCategory = filters.subCategory;
    }

    if (filters.trending) {
      query.trending = filters.trending;
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    return products;
  }

  async getProductById(productId) {
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  async getProductBySlug(slug) {
    const product = await Product.findOne({ slug, isActive: true });
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  async getProductsByCategory(category) {
    const products = await Product.find({ category, isActive: true }).sort({ trending: -1, createdAt: -1 });
    return products;
  }

  async getProductsBySubCategory(category, subCategory) {
    const products = await Product.find({
      category,
      subCategory,
      isActive: true,
    }).sort({ createdAt: -1 });
    return products;
  }

  async getTrendingProducts(category = null) {
    const query = { trending: true, isActive: true };
    if (category) {
      query.category = category;
    }

    const products = await Product.find(query).limit(10);
    return products;
  }

  async searchProducts(searchTerm) {
    const products = await Product.find({
      isActive: true,
      $or: [
        { name: { $regex: searchTerm, $options: 'i' } },
        { brand: { $regex: searchTerm, $options: 'i' } },
        { description: { $regex: searchTerm, $options: 'i' } },
      ],
    });

    return products;
  }

  async createProduct(productData) {
    const productId = 'PROD-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    const product = new Product({
      id: new mongoose.Types.ObjectId().toString(),
      productId,
      ...productData,
    });
    await product.save();
    return product;
  }

  async updateProduct(productId, updates) {
    const product = await Product.findByIdAndUpdate(productId, updates, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      throw new Error('Product not found');
    }

    return product;
  }

  async deleteProduct(productId) {
    const product = await Product.findByIdAndUpdate(productId, { isActive: false }, { new: true });
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }
}

module.exports = new ProductService();
