const Booking = require('../models/Booking');
const Product = require('../models/Product');

async function enrichBookingsWithProducts(bookings) {
  const productIds = [...new Set(
    bookings.flatMap((b) => b.items.map((i) => i.productId).filter(Boolean))
  )];

  if (productIds.length === 0) return bookings;

  const products = await Product.find(
    { id: { $in: productIds } },
    'id name brand category slug images price'
  ).lean();

  const productMap = {};
  products.forEach((p) => { productMap[p.id] = p; });

  return bookings.map((booking) => {
    const b = booking.toObject ? booking.toObject() : booking;
    b.items = b.items.map((item) => {
      const prod = item.productId ? productMap[item.productId] : null;
      return prod ? { ...item, product: prod } : item;
    });
    return b;
  });
}

class BookingService {
  async createGuestBooking(bookingData, userId = null) {
    const { customerName, customerEmail, customerPhone, items } = bookingData;

    if (!customerName || !customerEmail || !customerPhone) {
      throw new Error('Name, email, and phone are required');
    }
    if (!items || items.length === 0) {
      throw new Error('At least one item is required');
    }

    const booking = new Booking({
      ...(userId ? { userId } : {}),
      customerName,
      customerEmail,
      customerPhone,
      isGuestBooking: !userId,
      items,
      notes: bookingData.notes,
    });

    await booking.save();
    return booking;
  }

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

    return enrichBookingsWithProducts(bookings);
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

    return enrichBookingsWithProducts(bookings);
  }
}

module.exports = new BookingService();
