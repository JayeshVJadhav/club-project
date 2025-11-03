const Club = require('../models/Club');
const Event = require('../models/Event');

exports.getClubProfile = async (req, res) => {
  try {
    const clubId = req.user.id;
    const club = await Club.findById(clubId).select('-password').populate('events');
    if (!club) return res.status(404).json({ message: 'Club not found' });
    res.json(club);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateClub = async (req, res) => {
  try {
    const clubId = req.user.id;
    const updates = req.body;
    const club = await Club.findByIdAndUpdate(clubId, updates, { new: true }).select('-password');
    res.json(club);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getClubEvents = async (req, res) => {
  try {
    const clubId = req.user.id;
    const events = await Event.find({ club: clubId }).populate('participants', 'name email');
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
