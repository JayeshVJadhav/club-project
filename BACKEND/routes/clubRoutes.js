const express = require('express');
const router = express.Router();
const clubController = require('../controllers/clubController');
const { protect, only } = require('../middleware/authMiddleware');

// All club-specific routes protected and role-check
router.get('/me', protect, only('club'), clubController.getClubProfile);
router.put('/me', protect, only('club'), clubController.updateClub);
router.get('/me/events', protect, only('club'), clubController.getClubEvents);

module.exports = router;
