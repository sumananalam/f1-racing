const Team = require('../models/Team');
const Driver = require('../models/Driver');

// @desc    Get all teams (sorted by points descending for standings)
// @route   GET /api/teams
// @access  Public
const getTeams = async (req, res, next) => {
  try {
    const teams = await Team.find({}).sort({ points: -1 });
    res.json({ success: true, count: teams.length, data: teams });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single team by ID & get its drivers
// @route   GET /api/teams/:id
// @access  Public
const getTeamById = async (req, res, next) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) {
      res.status(404);
      throw new Error('Team not found');
    }

    // Find all drivers belonging to this team
    const drivers = await Driver.find({ team: team._id }).select('name number code nationality points wins podiums');

    res.json({
      success: true,
      data: team,
      drivers
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new team
// @route   POST /api/teams
// @access  Private/Admin
const createTeam = async (req, res, next) => {
  try {
    const { name, principal, chassis, engine, hq, points, podiums, wins, championships, color, image } = req.body;

    const teamExists = await Team.findOne({ name });
    if (teamExists) {
      res.status(400);
      throw new Error('Team with this name already exists');
    }

    const team = await Team.create({
      name,
      principal,
      chassis,
      engine,
      hq,
      points,
      podiums,
      wins,
      championships,
      color,
      image
    });

    res.status(201).json({ success: true, data: team });
  } catch (error) {
    next(error);
  }
};

// @desc    Update team details
// @route   PUT /api/teams/:id
// @access  Private/Admin
const updateTeam = async (req, res, next) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) {
      res.status(404);
      throw new Error('Team not found');
    }

    const fieldsToUpdate = [
      'name', 'principal', 'chassis', 'engine', 'hq', 
      'points', 'podiums', 'wins', 'championships', 'color', 'image'
    ];

    fieldsToUpdate.forEach(field => {
      if (req.body[field] !== undefined) {
        team[field] = req.body[field];
      }
    });

    const updatedTeam = await team.save();
    res.json({ success: true, data: updatedTeam });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete team
// @route   DELETE /api/teams/:id
// @access  Private/Admin
const deleteTeam = async (req, res, next) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) {
      res.status(404);
      throw new Error('Team not found');
    }

    // Verify if drivers are still associated with this team
    const associatedDrivers = await Driver.findOne({ team: team._id });
    if (associatedDrivers) {
      res.status(400);
      throw new Error('Cannot delete team: There are drivers currently linked to this team. Please reassign them first.');
    }

    await team.deleteOne();
    res.json({ success: true, message: 'Team removed successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTeams,
  getTeamById,
  createTeam,
  updateTeam,
  deleteTeam
};
