const Student = require('../models/Student');
const Event = require('../models/Event');

exports.getStudentProfile = async (req, res) => {
  try {
    const studentId = req.user.id;
    const student = await Student.findById(studentId).select('-password').populate('joinedEvents');
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const studentId = req.user.id;
    const updates = req.body;
    const student = await Student.findByIdAndUpdate(studentId, updates, { new: true }).select('-password');
    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getStudentEvents = async (req, res) => {
  try {
    const studentId = req.user.id;
    const events = await Event.find({ participants: studentId }).populate('club', 'name email');
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
