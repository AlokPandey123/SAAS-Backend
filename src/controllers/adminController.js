const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Product = require('../models/Product');
const User = require('../models/User');
const { sendSuccess, sendError } = require('../utils/response');

class AdminController {
  /* ─── Dashboard ─────────────────────────────────────────────────── */
  async getDashboard(req, res) {
    try {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

      const [
        totalBookings,
        pendingBookings,
        confirmedBookings,
        todayBookings,
        monthBookings,
        totalProducts,
        activeProducts,
        totalUsers,
        recentBookings,
      ] = await Promise.all([
        Booking.countDocuments(),
        Booking.countDocuments({ status: 'pending' }),
        Booking.countDocuments({ status: 'confirmed' }),
        Booking.countDocuments({ bookingDate: { $gte: startOfDay } }),
        Booking.countDocuments({ bookingDate: { $gte: startOfMonth } }),
        Product.countDocuments(),
        Product.countDocuments({ isActive: true }),
        User.countDocuments({ role: 'user' }),
        Booking.find()
          .sort({ bookingDate: -1 })
          .limit(10)
          .lean(),
      ]);

      sendSuccess(res, 'Dashboard data fetched', {
        stats: {
          totalBookings,
          pendingBookings,
          confirmedBookings,
          todayBookings,
          monthBookings,
          totalProducts,
          activeProducts,
          totalUsers,
        },
        recentBookings,
      });
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }

  /* ─── Bookings ───────────────────────────────────────────────────── */
  async getAllBookings(req, res) {
    try {
      const { status, page = 1, limit = 20, search } = req.query;
      const query = {};
      if (status && status !== 'all') query.status = status;
      if (search) {
        query.$or = [
          { customerName: { $regex: search, $options: 'i' } },
          { customerEmail: { $regex: search, $options: 'i' } },
          { customerPhone: { $regex: search, $options: 'i' } },
        ];
      }

      const skip = (Number(page) - 1) * Number(limit);
      const [bookings, total] = await Promise.all([
        Booking.find(query)
          .populate('userId', 'firstName lastName mobileNumber email')
          .sort({ bookingDate: -1 })
          .skip(skip)
          .limit(Number(limit))
          .lean(),
        Booking.countDocuments(query),
      ]);

      // Enrich items with full product data via productId
      const productIds = [...new Set(
        bookings.flatMap((b) => (b.items || []).map((i) => i.productId).filter(Boolean))
      )];
      if (productIds.length > 0) {
        const products = await Product.find(
          { id: { $in: productIds } },
          'id name brand category slug images price'
        ).lean();
        const productMap = {};
        products.forEach((p) => { productMap[p.id] = p; });
        bookings.forEach((b) => {
          (b.items || []).forEach((item) => {
            if (item.productId && productMap[item.productId]) {
              item.product = productMap[item.productId];
            }
          });
        });
      }

      sendSuccess(res, 'Bookings fetched', {
        bookings,
        pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) },
      });
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }

  async updateBookingStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const validStatuses = ['pending', 'confirmed', 'visited', 'cancelled'];
      if (!validStatuses.includes(status)) return sendError(res, 'Invalid status', 400);

      const booking = await Booking.findByIdAndUpdate(id, { status }, { new: true });
      if (!booking) return sendError(res, 'Booking not found', 404);
      sendSuccess(res, 'Booking status updated', booking);
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }

  async deleteBooking(req, res) {
    try {
      const booking = await Booking.findByIdAndDelete(req.params.id);
      if (!booking) return sendError(res, 'Booking not found', 404);
      sendSuccess(res, 'Booking deleted');
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }

  /* ─── Products ───────────────────────────────────────────────────── */
  async getAllProducts(req, res) {
    try {
      const { category, search, page = 1, limit = 20 } = req.query;
      const query = {};
      if (category && category !== 'all') query.category = category;
      if (search) query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
      ];

      const skip = (Number(page) - 1) * Number(limit);
      const [products, total] = await Promise.all([
        Product.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
        Product.countDocuments(query),
      ]);
      sendSuccess(res, 'Products fetched', {
        products,
        pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) },
      });
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }

  async createProduct(req, res) {
    try {
      const product = new Product({
        id: new mongoose.Types.ObjectId().toString(),
        productId: 'PROD-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
        ...req.body,
      });
      await product.save();
      sendSuccess(res, 'Product created', product, 201);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async updateProduct(req, res) {
    try {
      const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true, runValidators: true,
      });
      if (!product) return sendError(res, 'Product not found', 404);
      sendSuccess(res, 'Product updated', product);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async toggleProductStatus(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) return sendError(res, 'Product not found', 404);
      product.isActive = !product.isActive;
      await product.save();
      sendSuccess(res, `Product ${product.isActive ? 'activated' : 'deactivated'}`, product);
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }

  async deleteProduct(req, res) {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);
      if (!product) return sendError(res, 'Product not found', 404);
      sendSuccess(res, 'Product deleted');
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }

  /* ─── Users/Customers ────────────────────────────────────────────── */
  async getAllUsers(req, res) {
    try {
      const users = await User.find({ role: 'user' })
        .select('-password')
        .sort({ createdAt: -1 })
        .lean();
      sendSuccess(res, 'Users fetched', users);
    } catch (error) {
      sendError(res, error.message, 500);
    }
  }

}

module.exports = new AdminController();
