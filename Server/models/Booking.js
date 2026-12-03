const mongoose = require('mongoose');
const bookingSchema = new mongoose.Schema({
  hotelName: String,
  name: String,
  phone: String,
  checkIn: String,
  checkOut: String,
  guests: Number,
  bookingId: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Booking', bookingSchema);
