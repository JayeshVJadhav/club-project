const Event = require('../models/Event');
const Club = require('../models/Club');
const Student = require('../models/Student');
const mongoose = require('mongoose');

exports.createEvent = async (req, res) => {
  try {
    // only clubs allowed (check performed in route middleware)
    const clubId = req.user.id;
    const { title, description, date, venue, registrationLink } = req.body;
    const banner = req.file ? `/uploads/${req.file.filename}` : undefined;

    if (!title || !date) return res.status(400).json({ message: 'Title and date required' });

    const event = await Event.create({
      title,
      description,
      date,
      venue,
      registrationLink,
      banner,
      club: clubId
    });

    // push to club.events
    await Club.findByIdAndUpdate(clubId, { $push: { events: event._id } });

    res.status(201).json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating event' });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const clubId = req.user.id;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (String(event.club) !== String(clubId)) return res.status(403).json({ message: 'Not authorized' });

    const updates = req.body;
    if (req.file) updates.banner = `/uploads/${req.file.filename}`;

    const updated = await Event.findByIdAndUpdate(eventId, updates, { new: true });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating event' });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const clubId = req.user.id;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (String(event.club) !== String(clubId)) return res.status(403).json({ message: 'Not authorized' });

    await Event.findByIdAndDelete(eventId);
    // remove event from club.events
    await Club.findByIdAndUpdate(clubId, { $pull: { events: eventId } });

    res.json({ message: 'Event deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error deleting event' });
  }
};

exports.getAllEvents = async (req, res) => {
  try {
    // search and filters (q=search, club=clubId, from, to)
    const { q, club, from, to, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { venue: { $regex: q, $options: 'i' } }
      ];
    }

    if (club && mongoose.Types.ObjectId.isValid(club)) filter.club = club;
    if (from || to) filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);

    const events = await Event.find(filter)
      .populate('club', 'name email')
      .sort({ date: 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit, 10));

    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching events' });
  }
};

exports.getEventDetails = async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await Event.findById(eventId).populate('club', 'name email').populate('participants', 'name email');
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.registerForEvent = async (req, res) => {
  try {
    // only students should call; but middleware will check role
    const eventId = req.params.id;
    const studentId = req.user.id;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    // avoid duplicates
    if (event.participants.includes(studentId)) {
      return res.status(400).json({ message: 'Already registered' });
    }

    event.participants.push(studentId);
    await event.save();

    await Student.findByIdAndUpdate(studentId, { $push: { joinedEvents: eventId } });

    res.json({ message: 'Registered successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error registering for event' });
  }
};

exports.cancelRegistration = async (req, res) => {
  try {
    const eventId = req.params.id;
    const studentId = req.user.id;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    event.participants = event.participants.filter(p => String(p) !== String(studentId));
    await event.save();

    await Student.findByIdAndUpdate(studentId, { $pull: { joinedEvents: eventId } });

    res.json({ message: 'Registration cancelled' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error cancelling registration' });
  }
};
