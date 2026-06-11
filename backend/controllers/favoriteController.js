const Favorite = require('../models/Favorite');
const Driver = require('../models/Driver');
const Team = require('../models/Team');

// @desc    Get user's favorites
// @route   GET /api/favorites
// @access  Private
const getFavorites = async (req, res, next) => {
  try {
    let favorites = await Favorite.findOne({ user: req.user._id })
      .populate({
        path: 'drivers',
        populate: { path: 'team', select: 'name color' }
      })
      .populate('teams');

    // Fallback in case favorites object wasn't created yet
    if (!favorites) {
      favorites = await Favorite.create({
        user: req.user._id,
        drivers: [],
        teams: []
      });
    }

    res.json({ success: true, data: favorites });
  } catch (error) {
    next(error);
  }
};

// @desc    Add driver to favorites
// @route   POST /api/favorites/drivers/:driverId
// @access  Private
const addFavoriteDriver = async (req, res, next) => {
  try {
    const { driverId } = req.params;

    // Verify driver exists
    const driver = await Driver.findById(driverId);
    if (!driver) {
      res.status(404);
      throw new Error('Driver not found');
    }

    let favorites = await Favorite.findOne({ user: req.user._id });
    if (!favorites) {
      favorites = new Favorite({ user: req.user._id, drivers: [], teams: [] });
    }

    // Add driver if not already in list
    if (favorites.drivers.includes(driverId)) {
      return res.status(400).json({ success: false, message: 'Driver is already in favorites' });
    }

    favorites.drivers.push(driverId);
    await favorites.save();

    res.json({ success: true, message: 'Driver added to favorites', data: favorites });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove driver from favorites
// @route   DELETE /api/favorites/drivers/:driverId
// @access  Private
const removeFavoriteDriver = async (req, res, next) => {
  try {
    const { driverId } = req.params;

    let favorites = await Favorite.findOne({ user: req.user._id });
    if (!favorites) {
      res.status(404);
      throw new Error('Favorites list not found');
    }

    // Pull driver ID from list
    favorites.drivers = favorites.drivers.filter(id => id.toString() !== driverId);
    await favorites.save();

    res.json({ success: true, message: 'Driver removed from favorites', data: favorites });
  } catch (error) {
    next(error);
  }
};

// @desc    Add team to favorites
// @route   POST /api/favorites/teams/:teamId
// @access  Private
const addFavoriteTeam = async (req, res, next) => {
  try {
    const { teamId } = req.params;

    // Verify team exists
    const team = await Team.findById(teamId);
    if (!team) {
      res.status(404);
      throw new Error('Constructor team not found');
    }

    let favorites = await Favorite.findOne({ user: req.user._id });
    if (!favorites) {
      favorites = new Favorite({ user: req.user._id, drivers: [], teams: [] });
    }

    // Add team if not already in list
    if (favorites.teams.includes(teamId)) {
      return res.status(400).json({ success: false, message: 'Team is already in favorites' });
    }

    favorites.teams.push(teamId);
    await favorites.save();

    res.json({ success: true, message: 'Team added to favorites', data: favorites });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove team from favorites
// @route   DELETE /api/favorites/teams/:teamId
// @access  Private
const removeFavoriteTeam = async (req, res, next) => {
  try {
    const { teamId } = req.params;

    let favorites = await Favorite.findOne({ user: req.user._id });
    if (!favorites) {
      res.status(404);
      throw new Error('Favorites list not found');
    }

    // Pull team ID from list
    favorites.teams = favorites.teams.filter(id => id.toString() !== teamId);
    await favorites.save();

    res.json({ success: true, message: 'Team removed from favorites', data: favorites });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFavorites,
  addFavoriteDriver,
  removeFavoriteDriver,
  addFavoriteTeam,
  removeFavoriteTeam
};
