const Booking = require('../models/Booking');
const Product = require('../models/Product');

class BookingService {
  async createBooking(userId, bookingData) {
    const { productId, color, size, quantity = 1 } = bookingData;

    // Get product details
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }

    // Create booking
    const booking = new Booking({
      userId,
      productId,
      productSlug: product.slug,
      productName: product.name,
      price: product.price,
      color,
      size,
      quantity,
      image: product.images[0],
      deliveryAddress: bookingData.deliveryAddress,
      notes: bookingData.notes,
    });

    await booking.save();
    return booking;
  }

  async getUserBookings(userId) {
    const bookings = await Booking.find({ userId })
      .populate('productId', 'name brand category')
      .sort({ bookingDate: -1 });

    return bookings;
  }

  async getBookingById(bookingId) {
    const booking = await Booking.findById(bookingId).populate('productId', 'name brand category');

    if (!booking) {
      throw new Error('Booking not found');
    }

    return booking;
  }

  async updateBookingStatus(bookingId, status) {
    const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      throw new Error('Invalid booking status');
    }

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true, runValidators: true }
    ).populate('productId', 'name brand category');

    if (!booking) {
      throw new Error('Booking not found');
    }

    return booking;
  }

  async updateBooking(bookingId, updates) {
    const booking = await Booking.findByIdAndUpdate(bookingId, updates, {
      new: true,
      runValidators: true,
    }).populate('productId', 'name brand category');

    if (!booking) {
      throw new Error('Booking not found');
    }

    return booking;
  }

  async cancelBooking(bookingId) {
    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status: 'cancelled' },
      { new: true }
    ).populate('productId', 'name brand category');

    if (!booking) {
      throw new Error('Booking not found');
    }

    return booking;
  }

  async getAllBookings(filters = {}) {
    const query = {};

    if (filters.status) {
      query.status = filters.status;
    }

    if (filters.userId) {
      query.userId = filters.userId;
    }

    const bookings = await Booking.find(query)
      .populate('userId', 'mobileNumber firstName lastName')
      .populate('productId', 'name brand category')
      .sort({ bookingDate: -1 });

    return bookings;
  }
}

module.exports = new BookingService();
