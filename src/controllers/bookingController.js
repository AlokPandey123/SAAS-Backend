const bookingService = require('../services/bookingService');
const { sendSuccess, sendError } = require('../utils/response');

class BookingController {
  async createGuestBooking(req, res) {
    try {
      const userId = req.user?.userId ?? null;
      const booking = await bookingService.createGuestBooking(req.body, userId);
      sendSuccess(res, 'Booking created successfully', booking, 201);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async createBooking(req, res) {
    try {
      const userId = req.user.userId;
      const bookingData = req.body;

      // Validation
      if (!bookingData.productId) {
        return sendError(res, 'Product ID is required', 400);
      }

      const booking = await bookingService.createBooking(userId, bookingData);
      sendSuccess(res, 'Booking created successfully', booking, 201);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async getUserBookings(req, res) {
    try {
      const userId = req.user.userId;
      const bookings = await bookingService.getUserBookings(userId);
      sendSuccess(res, 'User bookings retrieved successfully', bookings);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async getBookingById(req, res) {
    try {
      const { id } = req.params;
      const booking = await bookingService.getBookingById(id);

      // Check if user owns this booking
      if (booking.userId.toString() !== req.user.userId) {
        return sendError(res, 'Unauthorized access to this booking', 403);
      }

      sendSuccess(res, 'Booking retrieved successfully', booking);
    } catch (error) {
      sendError(res, error.message, 404);
    }
  }

  async updateBooking(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;

      const booking = await bookingService.getBookingById(id);

      // Check if user owns this booking
      if (booking.userId.toString() !== req.user.userId) {
        return sendError(res, 'Unauthorized access to this booking', 403);
      }

      const updatedBooking = await bookingService.updateBooking(id, updates);
      sendSuccess(res, 'Booking updated successfully', updatedBooking);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async cancelBooking(req, res) {
    try {
      const { id } = req.params;

      const booking = await bookingService.getBookingById(id);

      // Check if user owns this booking
      if (booking.userId.toString() !== req.user.userId) {
        return sendError(res, 'Unauthorized access to this booking', 403);
      }

      const cancelledBooking = await bookingService.cancelBooking(id);
      sendSuccess(res, 'Booking cancelled successfully', cancelledBooking);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  // Admin endpoints
  async getAllBookings(req, res) {
    try {
      const { status, userId } = req.query;

      const filters = {};
      if (status) filters.status = status;
      if (userId) filters.userId = userId;

      const bookings = await bookingService.getAllBookings(filters);
      sendSuccess(res, 'All bookings retrieved successfully', bookings);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async updateBookingStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        return sendError(res, 'Status is required', 400);
      }

      const booking = await bookingService.updateBookingStatus(id, status);
      sendSuccess(res, 'Booking status updated successfully', booking);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }
}

module.exports = new BookingController();
