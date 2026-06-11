const express = require('express');
const router = express.Router();
const { getRaces, getRaceById, createRace, updateRace, deleteRace } = require('../controllers/raceController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(getRaces)
  .post(protect, admin, createRace);

router.route('/:id')
  .get(getRaceById)
  .put(protect, admin, updateRace)
  .delete(protect, admin, deleteRace);

module.exports = router;
