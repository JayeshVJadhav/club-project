const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// register club
router.post(
  '/register/club',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password min 6 chars')
  ],
  authController.registerClub
);

// register student
router.post(
  '/register/student',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password min 6 chars')
  ],
  authController.registerStudent
);

// login (role required: 'club' or 'student')
router.post('/login', authController.login);

// get current user
router.get('/me', protect, authController.getMe);

module.exports = router;
