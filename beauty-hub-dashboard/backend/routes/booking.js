const express  = require('express');
const router   = express.Router();
const Booking  = require('../models/Booking');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/bookings — admin only
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// POST /api/bookings — public (customers book without login)
router.post('/', async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

// PUT /api/bookings/:id — admin updates status
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(booking);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

module.exports = router;