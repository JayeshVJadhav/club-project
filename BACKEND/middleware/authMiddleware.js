const jwt = require('jsonwebtoken');
const Club = require('../models/Club');
const Student = require('../models/Student');

const authMiddleware = {};

authMiddleware.protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // token should contain { id, role } where role is 'club' or 'student'
    if (!decoded || !decoded.id || !decoded.role) {
      return res.status(401).json({ message: 'Invalid token payload' });
    }

    req.user = { id: decoded.id, role: decoded.role };

    // Optionally attach full user object for convenience (avoid large data)
    if (decoded.role === 'club') {
      req.userDoc = await Club.findById(decoded.id).select('-password');
    } else {
      req.userDoc = await Student.findById(decoded.id).select('-password');
    }

    next();
  } catch (err) {
    console.error('Auth error', err.message);
    return res.status(401).json({ message: 'Token is not valid' });
  }
};

authMiddleware.only = (role) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: 'Not authenticated' });
  if (req.user.role !== role) return res.status(403).json({ message: 'Access denied for this role' });
  next();
};

module.exports = authMiddleware;
