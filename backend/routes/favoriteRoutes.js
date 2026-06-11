const express = require('express');
const router = express.Router();
const {
  getFavorites,
  addFavoriteDriver,
  removeFavoriteDriver,
  addFavoriteTeam,
  removeFavoriteTeam
} = require('../controllers/favoriteController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getFavorites);

router.route('/drivers/:driverId')
  .post(protect, addFavoriteDriver)
  .delete(protect, removeFavoriteDriver);

router.route('/teams/:teamId')
  .post(protect, addFavoriteTeam)
  .delete(protect, removeFavoriteTeam);

module.exports = router;
