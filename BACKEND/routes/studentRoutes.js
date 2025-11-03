const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { protect, only } = require('../middleware/authMiddleware');

router.get('/me', protect, only('student'), studentController.getStudentProfile);
router.put('/me', protect, only('student'), studentController.updateStudent);
router.get('/me/events', protect, only('student'), studentController.getStudentEvents);

module.exports = router;
