const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  service:  { type: String, required: true },
  price:    { type: Number, required: true },
  duration: { type: String, required: true },
  date:     { type: String, required: true },
  time:     { type: String, required: true },
  name:     { type: String, required: true },
  phone:    { type: String, required: true },
  notes:    { type: String, default: '' },
  status:   { type: String, default: 'pending', enum: ['pending', 'confirmed', 'cancelled'] },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);