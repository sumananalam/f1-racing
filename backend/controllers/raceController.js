const Race = require('../models/Race');

// @desc    Get all races (sorted by round/date for calendar)
// @route   GET /api/races
// @access  Public
const getRaces = async (req, res, next) => {
  try {
    const races = await Race.find({}).populate('winner', 'name code').sort({ round: 1 });
    res.json({ success: true, count: races.length, data: races });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single race by ID
// @route   GET /api/races/:id
// @access  Public
const getRaceById = async (req, res, next) => {
  try {
    const race = await Race.findById(req.params.id).populate('winner', 'name code nationality points');
    if (!race) {
      res.status(404);
      throw new Error('Race not found');
    }
    res.json({ success: true, data: race });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new race
// @route   POST /api/races
// @access  Private/Admin
const createRace = async (req, res, next) => {
  try {
    const { round, name, circuit, location, date, laps, length, distance, lapRecord, description, status, winner } = req.body;

    const roundExists = await Race.findOne({ round });
    if (roundExists) {
      res.status(400);
      throw new Error(`Race round ${round} already exists in calendar`);
    }

    const race = await Race.create({
      round,
      name,
      circuit,
      location,
      date,
      laps,
      length,
      distance,
      lapRecord,
      description,
      status,
      winner: winner || null
    });

    res.status(201).json({ success: true, data: race });
  } catch (error) {
    next(error);
  }
};

// @desc    Update race details
// @route   PUT /api/races/:id
// @access  Private/Admin
const updateRace = async (req, res, next) => {
  try {
    const race = await Race.findById(req.params.id);
    if (!race) {
      res.status(404);
      throw new Error('Race not found');
    }

    const fieldsToUpdate = [
      'round', 'name', 'circuit', 'location', 'date', 
      'laps', 'length', 'distance', 'lapRecord', 'description', 'status', 'winner'
    ];

    fieldsToUpdate.forEach(field => {
      if (req.body[field] !== undefined) {
        // Handle empty winner fields cleanly (set to null if blank string passed)
        if (field === 'winner' && req.body[field] === '') {
          race[field] = null;
        } else {
          race[field] = req.body[field];
        }
      }
    });

    const updatedRace = await race.save();
    res.json({ success: true, data: updatedRace });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete race
// @route   DELETE /api/races/:id
// @access  Private/Admin
const deleteRace = async (req, res, next) => {
  try {
    const race = await Race.findById(req.params.id);
    if (!race) {
      res.status(404);
      throw new Error('Race not found');
    }

    await race.deleteOne();
    res.json({ success: true, message: 'Race removed from calendar' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRaces,
  getRaceById,
  createRace,
  updateRace,
  deleteRace
};
