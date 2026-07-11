const User = require('../models/User');
const { generateToken } = require('../utils/jwt');

const userPublicFields = (user) => ({
  id: user._id,
  mobileNumber: user.mobileNumber,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  role: user.role,
});

class AuthService {
  async register(mobileNumber, password, firstName, lastName) {
    const existingUser = await User.findOne({ mobileNumber });
    if (existingUser) throw new Error('User with this mobile number already exists');

    const user = new User({ mobileNumber, password, firstName, lastName });
    await user.save();

    const token = generateToken(user._id, user.role);
    return { user: userPublicFields(user), token };
  }

  async login(mobileNumber, password) {
    const user = await User.findOne({ mobileNumber }).select('+password');
    if (!user) throw new Error('Invalid mobile number or password');

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) throw new Error('Invalid mobile number or password');

    const token = generateToken(user._id, user.role);
    return { user: userPublicFields(user), token };
  }

  async getUserById(userId) {
    const user = await User.findById(userId).select('-password');
    if (!user) throw new Error('User not found');
    return user;
  }

  async updateProfile(userId, updates) {
    const user = await User.findByIdAndUpdate(userId, updates, {
      new: true,
      runValidators: true,
    }).select('-password');
    if (!user) throw new Error('User not found');
    return user;
  }
}

module.exports = new AuthService();
