const User = require('../models/User');
const { generateToken } = require('../utils/jwt');

class AuthService {
  async register(mobileNumber, password, firstName, lastName) {
    // Check if user already exists
    const existingUser = await User.findOne({ mobileNumber });
    if (existingUser) {
      throw new Error('User with this mobile number already exists');
    }

    // Create new user
    const user = new User({
      mobileNumber,
      password,
      firstName,
      lastName,
    });

    await user.save();

    // Generate token
    const token = generateToken(user._id);

    return {
      user: {
        id: user._id,
        mobileNumber: user.mobileNumber,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      token,
    };
  }

  async login(mobileNumber, password) {
    // Find user by mobile number
    const user = await User.findOne({ mobileNumber }).select('+password');
    if (!user) {
      throw new Error('Invalid mobile number or password');
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new Error('Invalid mobile number or password');
    }

    // Generate token
    const token = generateToken(user._id);

    return {
      user: {
        id: user._id,
        mobileNumber: user.mobileNumber,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      token,
    };
  }

  async getUserById(userId) {
    const user = await User.findById(userId).select('-password');
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  async updateProfile(userId, updates) {
    const user = await User.findByIdAndUpdate(userId, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }
}

module.exports = new AuthService();
