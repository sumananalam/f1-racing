const Driver = require('../models/Driver');

// @desc    Get all drivers (sorted by points descending for standings)
// @route   GET /api/drivers
// @access  Public
const getDrivers = async (req, res, next) => {
  try {
    const drivers = await Driver.find({}).populate('team', 'name color principal hq').sort({ points: -1 });
    res.json({ success: true, count: drivers.length, data: drivers });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single driver by ID
// @route   GET /api/drivers/:id
// @access  Public
const getDriverById = async (req, res, next) => {
  try {
    const driver = await Driver.findById(req.params.id).populate('team');
    if (!driver) {
      res.status(404);
      throw new Error('Driver not found');
    }
    res.json({ success: true, data: driver });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new driver
// @route   POST /api/drivers
// @access  Private/Admin
const createDriver = async (req, res, next) => {
  try {
    const { name, number, code, nationality, dob, bio, points, podiums, wins, championships, team, image } = req.body;

    // Check if number already registered
    const numberExists = await Driver.findOne({ number });
    if (numberExists) {
      res.status(400);
      throw new Error(`Driver number ${number} is already in use`);
    }

    const driver = await Driver.create({
      name,
      number,
      code,
      nationality,
      dob,
      bio,
      points,
      podiums,
      wins,
      championships,
      team,
      image
    });

    res.status(201).json({ success: true, data: driver });
  } catch (error) {
    next(error);
  }
};

// @desc    Update driver details
// @route   PUT /api/drivers/:id
// @access  Private/Admin
const updateDriver = async (req, res, next) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) {
      res.status(404);
      throw new Error('Driver not found');
    }

    // List of allowable fields to update
    const fieldsToUpdate = [
      'name', 'number', 'code', 'nationality', 'dob', 'bio', 
      'points', 'podiums', 'wins', 'championships', 'team', 'image'
    ];

    fieldsToUpdate.forEach(field => {
      if (req.body[field] !== undefined) {
        driver[field] = req.body[field];
      }
    });

    const updatedDriver = await driver.save();
    res.json({ success: true, data: updatedDriver });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete driver
// @route   DELETE /api/drivers/:id
// @access  Private/Admin
const deleteDriver = async (req, res, next) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) {
      res.status(404);
      throw new Error('Driver not found');
    }

    await driver.deleteOne();
    res.json({ success: true, message: 'Driver removed successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDrivers,
  getDriverById,
  createDriver,
  updateDriver,
  deleteDriver
};
