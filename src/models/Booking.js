const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema(
  {
    // Optional for guest bookings
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    // Guest customer info
    customerName: { type: String },
    customerEmail: { type: String },
    customerPhone: { type: String },
    isGuestBooking: { type: Boolean, default: false },
    // Single product (legacy / direct product booking)
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
    },
    productSlug: String,
    productName: String,
    price: Number,
    color: String,
    size: String,
    quantity: {
      type: Number,
      default: 1,
    },
    image: String,
    // Multiple items (cart booking)
    items: [
      {
        productId: String,
        productName: String,
        price: Number,
        quantity: { type: Number, default: 1 },
        color: String,
        size: String,
        image: String,
      },
    ],
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'visited', 'cancelled'],
      default: 'pending',
    },
    bookingDate: {
      type: Date,
      default: Date.now,
    },
    deliveryDate: Date,
    notes: String,
    deliveryAddress: {
      street: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', BookingSchema);
