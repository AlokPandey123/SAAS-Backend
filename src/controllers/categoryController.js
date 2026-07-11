const Category = require('../models/Category');
const { sendSuccess, sendError } = require('../utils/response');

class CategoryController {
  async getAllCategories(req, res) {
    try {
      const filter = {};
      if (req.query.activeOnly !== 'false') filter.isActive = true;

      const categories = await Category.find(filter).sort({ name: 1 });
      sendSuccess(res, 'Categories fetched', categories);
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }

  async getCategoryById(req, res) {
    try {
      const category = await Category.findOne({ id: req.params.id });
      if (!category) return sendError(res, 'Category not found', 404);
      sendSuccess(res, 'Category fetched', category);
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }

  async createCategory(req, res) {
    try {
      const { id, name, description, subCategories } = req.body;

      if (!id || !name) return sendError(res, 'id and name are required', 400);

      const exists = await Category.findOne({ id: id.toLowerCase().trim() });
      if (exists) return sendError(res, `Category '${id}' already exists`, 409);

      const category = await Category.create({ id, name, description, subCategories });
      sendSuccess(res, 'Category created successfully', category, 201);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async updateCategory(req, res) {
    try {
      const { name, description, subCategories, isActive } = req.body;

      const category = await Category.findOneAndUpdate(
        { id: req.params.id },
        { name, description, subCategories, isActive },
        { new: true, runValidators: true }
      );

      if (!category) return sendError(res, 'Category not found', 404);
      sendSuccess(res, 'Category updated successfully', category);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async deleteCategory(req, res) {
    try {
      const category = await Category.findOneAndDelete({ id: req.params.id });
      if (!category) return sendError(res, 'Category not found', 404);
      sendSuccess(res, 'Category deleted successfully', category);
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }
}

module.exports = new CategoryController();
