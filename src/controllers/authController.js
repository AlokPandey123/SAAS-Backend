const authService = require('../services/authService');
const { sendSuccess, sendError } = require('../utils/response');

class AuthController {
  async register(req, res) {
    try {
      const { mobileNumber, password, firstName, lastName } = req.body;

      // Validation
      if (!mobileNumber || !password || !firstName || !lastName) {
        return sendError(res, 'All fields are required', 400);
      }

      const result = await authService.register(mobileNumber, password, firstName, lastName);
      sendSuccess(res, 'User registered successfully', result, 201);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }

  async login(req, res) {
    try {
      const { mobileNumber, password } = req.body;

      // Validation
      if (!mobileNumber || !password) {
        return sendError(res, 'Mobile number and password are required', 400);
      }

      const result = await authService.login(mobileNumber, password);
      sendSuccess(res, 'Login successful', result);
    } catch (error) {
      sendError(res, error.message, 401);
    }
  }

  async getProfile(req, res) {
    try {
      const userId = req.user.userId;
      const user = await authService.getUserById(userId);
      sendSuccess(res, 'Profile retrieved successfully', user);
    } catch (error) {
      sendError(res, error.message, 404);
    }
  }

  async updateProfile(req, res) {
    try {
      const userId = req.user.userId;
      const updates = req.body;

      // Prevent password update through this endpoint
      delete updates.password;
      delete updates.mobileNumber;

      const user = await authService.updateProfile(userId, updates);
      sendSuccess(res, 'Profile updated successfully', user);
    } catch (error) {
      sendError(res, error.message, 400);
    }
  }
}

module.exports = new AuthController();
