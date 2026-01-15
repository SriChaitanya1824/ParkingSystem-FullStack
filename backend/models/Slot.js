const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  slotNumber: String,
  vehicleType: String
});

module.exports = mongoose.model('Slot', slotSchema);
