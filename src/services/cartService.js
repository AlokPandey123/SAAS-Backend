const Cart = require('../models/Cart');
const Product = require('../models/Product');

class CartService {
  async getCart(userId) {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
      await cart.save();
    }

    return cart;
  }

  async addToCart(userId, productId, color, size, quantity = 1) {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    // Get product details
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }

    // Check if item already exists in cart
    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId.toString() && item.color === color && item.size === size
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        productId,
        productSlug: product.slug,
        productName: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        color,
        size,
        quantity,
        image: product.images[0],
      });
    }

    // Recalculate totals
    this._recalculateCartTotals(cart);
    await cart.save();

    return cart;
  }

  async removeFromCart(userId, itemId) {
    const cart = await Cart.findOne({ userId });

    if (!cart) {
      throw new Error('Cart not found');
    }

    cart.items = cart.items.filter((item) => item._id.toString() !== itemId.toString());

    // Recalculate totals
    this._recalculateCartTotals(cart);
    await cart.save();

    return cart;
  }

  async updateCartItemQuantity(userId, itemId, quantity) {
    const cart = await Cart.findOne({ userId });

    if (!cart) {
      throw new Error('Cart not found');
    }

    const item = cart.items.find((item) => item._id.toString() === itemId.toString());

    if (!item) {
      throw new Error('Item not found in cart');
    }

    if (quantity <= 0) {
      // Remove item if quantity is 0 or less
      cart.items = cart.items.filter((item) => item._id.toString() !== itemId.toString());
    } else {
      item.quantity = quantity;
    }

    // Recalculate totals
    this._recalculateCartTotals(cart);
    await cart.save();

    return cart;
  }

  async clearCart(userId) {
    const cart = await Cart.findOne({ userId });

    if (!cart) {
      throw new Error('Cart not found');
    }

    cart.items = [];
    cart.totalItems = 0;
    cart.totalPrice = 0;

    await cart.save();

    return cart;
  }

  _recalculateCartTotals(cart) {
    cart.totalItems = cart.items.length;
    cart.totalPrice = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cart.lastUpdated = new Date();
  }
}

module.exports = new CartService();
