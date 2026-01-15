const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  slotId: mongoose.Schema.Types.ObjectId,
  vehicleNumber: String,
  startTime: Date,
  endTime: Date,
  status: { type: String, default: 'reserved' }
});

module.exports = mongoose.model('Reservation', reservationSchema);
