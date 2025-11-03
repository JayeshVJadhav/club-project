const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: Date, required: true },
  venue: { type: String },
  registrationLink: { type: String },
  banner: { type: String }, // path to uploaded image
  club: { type: mongoose.Schema.Types.ObjectId, ref: 'Club', required: true },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', EventSchema);
