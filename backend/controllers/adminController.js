const User = require('../models/User');
const Driver = require('../models/Driver');
const Team = require('../models/Team');
const Race = require('../models/Race');
const News = require('../models/News');

// @desc    Get dashboard metrics and database collection counts
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res, next) => {
  try {
    const userCount = await User.countDocuments({});
    const driverCount = await Driver.countDocuments({});
    const teamCount = await Team.countDocuments({});
    const raceCount = await Race.countDocuments({});
    const newsCount = await News.countDocuments({});

    // Retrieve highest-performing driver and constructor
    const topDriver = await Driver.findOne({}).sort({ points: -1 }).select('name points number code');
    const topTeam = await Team.findOne({}).sort({ points: -1 }).select('name points color');

    res.json({
      success: true,
      stats: {
        users: userCount,
        drivers: driverCount,
        teams: teamCount,
        races: raceCount,
        news: newsCount
      },
      leaders: {
        driver: topDriver || null,
        team: topTeam || null
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminStats
};
