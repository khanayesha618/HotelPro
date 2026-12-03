const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// Booking banao
router.post('/', async (req, res) => {
  const booking = new Booking(req.body);
  await booking.save();
  res.json(booking);
});

// Saari bookings dekho
router.get('/', async (req, res) => {
  const bookings = await Booking.find().sort({ createdAt: -1 });
  res.json(bookings);
});

module.exports = router;
