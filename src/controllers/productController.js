const productService = require('../services/productService');
const { sendSuccess, sendError } = require('../utils/response');

class ProductController {
  async getAllProducts(req, res) {
    try {
      const { category, subCategory, trending } = req.query;

      const filters = {};
      if (category) filters.category = category;
      if (subCategory) filters.subCategory = subCategory;
      if (trending) filters.trending = trending === 'true';

      const products = await productService.getAllProducts(filters);
      sendSuccess(res, 'Products retrieved successfully', products);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async getProductById(req, res) {
    try {
      const { id } = req.params;
      const product = await productService.getProductById(id);
      sendSuccess(res, 'Product retrieved successfully', product);
    } catch (error) {
      sendError(res, error.message, 404);
    }
  }

  async getProductBySlug(req, res) {
    try {
      const { slug } = req.params;
      const product = await productService.getProductBySlug(slug);
      sendSuccess(res, 'Product retrieved successfully', product);
    } catch (error) {
      sendError(res, error.message, 404);
    }
  }

  async getProductsByCategory(req, res) {
    try {
      const { category } = req.params;
      const products = await productService.getProductsByCategory(category);
      sendSuccess(res, 'Products retrieved successfully', products);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async getProductsBySubCategory(req, res) {
    try {
      const { category, subCategory } = req.params;
      const products = await productService.getProductsBySubCategory(category, subCategory);
      sendSuccess(res, 'Products retrieved successfully', products);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async getTrendingProducts(req, res) {
    try {
      const { category } = req.query;
      const products = await productService.getTrendingProducts(category);
      sendSuccess(res, 'Trending products retrieved successfully', products);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async searchProducts(req, res) {
    try {
      const { q } = req.query;

      if (!q || q.length < 2) {
        return sendError(res, 'Search term must be at least 2 characters', 400);
      }

      const products = await productService.searchProducts(q);
      sendSuccess(res, 'Search results retrieved successfully', products);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async createProduct(req, res) {
    try {
      const productData = req.body;
      const product = await productService.createProduct(productData);
      sendSuccess(res, 'Product created successfully', product, 201);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      const product = await productService.updateProduct(id, updates);
      sendSuccess(res, 'Product updated successfully', product);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async deleteProduct(req, res) {
    try {
      const { id } = req.params;
      const product = await productService.deleteProduct(id);
      sendSuccess(res, 'Product deleted successfully', product);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }
}

module.exports = new ProductController();
