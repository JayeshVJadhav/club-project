const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const Club = require('../models/Club');
const Student = require('../models/Student');

const createToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

exports.registerClub = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array(), message: 'Validation failed' });
    }

    const { name, email, password, description, website } = req.body;

    // basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password required' });
    }

    const existing = await Club.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already registered as club' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const club = await Club.create({
      name, email, password: hashed, description, website
    });

    const token = createToken(club._id, 'club');
    res.status(201).json({ token, user: { id: club._id, name: club.name, email: club.email, role: 'club' } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error registering club' });
  }
};

exports.registerStudent = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array(), message: 'Validation failed' });
    }

    const { name, email, password, department, year } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password required' });
    }

    const existing = await Student.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already registered as student' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const student = await Student.create({
      name, email, password: hashed, department, year
    });

    const token = createToken(student._id, 'student');
    res.status(201).json({ token, user: { id: student._id, name: student.name, email: student.email, role: 'student' } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error registering student' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) return res.status(400).json({ message: 'email, password and role required' });

    let user;
    if (role === 'club') user = await Club.findOne({ email });
    else user = await Student.findOne({ email });

    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = createToken(user._id, role);
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error logging in' });
  }
};

exports.getMe = async (req, res) => {
  try {
    // req.userDoc is attached in middleware.protect
    if (!req.userDoc) return res.status(404).json({ message: 'User not found' });
    res.json({ user: req.userDoc, role: req.user.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching profile' });
  }
};
