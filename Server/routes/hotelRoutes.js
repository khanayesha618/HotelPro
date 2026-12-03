const express = require('express');
const router = express.Router();
const Hotel = require('../models/Hotel');

// Sab hotels lao
router.get('/', async (req, res) => {
  const hotels = await Hotel.find();
  res.json(hotels);
});

// Hotel add karo (admin ke liye)
router.post('/', async (req, res) => {
  const hotel = new Hotel(req.body);
  await hotel.save();
  res.json(hotel);
});

module.exports = router;
