const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Favorite = require('../models/Favorite');

// Generate JWT Token helper
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretf1keyvalue', {
    expiresIn: '30d'
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    // Determine role: If email matches admin@f1.com, make them admin (handy for testing)
    const role = email === 'admin@f1.com' ? 'admin' : 'user';

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role
    });

    if (user) {
      // Create associated Favorites document for user
      await Favorite.create({
        user: user._id,
        drivers: [],
        teams: []
      });

      res.status(201).json({
        success: true,
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data provided');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });

    // Verify user and password
    if (user && (await user.comparePassword(password))) {
      res.json({
        success: true,
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(401);
      throw new Error('Invalid email or password');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user profile (including favorites)
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    // Fetch user favorites populated with driver & team info
    const favorites = await Favorite.findOne({ user: user._id })
      .populate({
        path: 'drivers',
        populate: { path: 'team', select: 'name color' }
      })
      .populate('teams');

    res.json({
      success: true,
      user,
      favorites: favorites ? { drivers: favorites.drivers, teams: favorites.teams } : { drivers: [], teams: [] }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile & change password
// @route   PUT /api/auth/profile
// @access  Private
const updateUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    // Password modification logic
    if (req.body.currentPassword && req.body.newPassword) {
      const isMatch = await user.comparePassword(req.body.currentPassword);
      if (!isMatch) {
        res.status(400);
        throw new Error('Current password is incorrect');
      }

      if (req.body.newPassword.length < 6) {
        res.status(400);
        throw new Error('New password must be at least 6 characters long');
      }

      user.password = req.body.newPassword;
    }

    const updatedUser = await user.save();

    res.json({
      success: true,
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      token: generateToken(updatedUser._id)
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile
};
