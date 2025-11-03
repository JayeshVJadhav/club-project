const express = require('express');
const router = express.Router();
const multer = require('multer');
const eventController = require('../controllers/eventController');
const upload = require('../middleware/uploadMiddleware');
const { protect, only } = require('../middleware/authMiddleware');

// Multer error handling middleware
const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'File too large (max 5MB)' });
    }
    return res.status(400).json({ message: 'File upload error: ' + err.message });
  }
  if (err) {
    return res.status(400).json({ message: err.message });
  }
  next();
};

// Public: list & details
router.get('/', eventController.getAllEvents);
router.get('/:id', eventController.getEventDetails);

// Club-only: create, update, delete
router.post('/', protect, only('club'), upload.single('banner'), handleMulterError, eventController.createEvent);
router.put('/:id', protect, only('club'), upload.single('banner'), handleMulterError, eventController.updateEvent);
router.delete('/:id', protect, only('club'), eventController.deleteEvent);

// Student-only: register / cancel
router.post('/:id/register', protect, only('student'), eventController.registerForEvent);
router.post('/:id/cancel', protect, only('student'), eventController.cancelRegistration);

module.exports = router;
