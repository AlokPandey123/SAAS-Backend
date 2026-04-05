const cartService = require('../services/cartService');
const { sendSuccess, sendError } = require('../utils/response');

class CartController {
  async getCart(req, res) {
    try {
      const userId = req.user.userId;
      const cart = await cartService.getCart(userId);
      sendSuccess(res, 'Cart retrieved successfully', cart);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async addToCart(req, res) {
    try {
      const userId = req.user.userId;
      const { productId, color, size, quantity } = req.body;

      // Validation
      if (!productId || !color || !size) {
        return sendError(res, 'Product ID, color, and size are required', 400);
      }

      const cart = await cartService.addToCart(userId, productId, color, size, quantity);
      sendSuccess(res, 'Item added to cart successfully', cart, 201);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async removeFromCart(req, res) {
    try {
      const userId = req.user.userId;
      const { itemId } = req.params;

      const cart = await cartService.removeFromCart(userId, itemId);
      sendSuccess(res, 'Item removed from cart successfully', cart);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async updateCartItemQuantity(req, res) {
    try {
      const userId = req.user.userId;
      const { itemId } = req.params;
      const { quantity } = req.body;

      if (!quantity || quantity < 0) {
        return sendError(res, 'Valid quantity is required', 400);
      }

      const cart = await cartService.updateCartItemQuantity(userId, itemId, quantity);
      sendSuccess(res, 'Cart item quantity updated successfully', cart);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async clearCart(req, res) {
    try {
      const userId = req.user.userId;
      const cart = await cartService.clearCart(userId);
      sendSuccess(res, 'Cart cleared successfully', cart);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }
}

module.exports = new CartController();
