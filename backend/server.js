const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Slot = require('./models/Slot');
const Reservation = require('./models/Reservation');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/parking_system');

app.post('/slots', async (req, res) => {
  const slot = await Slot.create(req.body);
  res.json(slot);
});

app.get('/available-slots', async (req, res) => {
  const { start, end } = req.query;
  const reservations = await Reservation.find({
    startTime: { $lt: new Date(end) },
    endTime: { $gt: new Date(start) }
  });

  const bookedSlots = reservations.map(r => r.slotId.toString());
  const slots = await Slot.find({ _id: { $nin: bookedSlots } });
  res.json(slots);
});

app.post('/reserve', async (req, res) => {
  const { slotId, vehicleNumber, startTime, endTime } = req.body;

  const conflict = await Reservation.findOne({
    slotId,
    startTime: { $lt: new Date(endTime) },
    endTime: { $gt: new Date(startTime) }
  });

  if (conflict) return res.status(400).json({ error: 'Slot already booked' });

  const reservation = await Reservation.create({
    slotId,
    vehicleNumber,
    startTime,
    endTime
  });

  res.json(reservation);
});

app.listen(4000);
