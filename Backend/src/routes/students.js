const express = require('express');
const Student = require('../models/Student');
const Booking = require('../models/Booking');
const HttpError = require('../utils/httpError');
const { todayUTC } = require('../utils/dates');

const router = express.Router();

// GET /api/students
router.get('/', async (req, res) => {
  res.json(await Student.find().sort({ name: 1 }));
});

// POST /api/students  { name, email }
router.post('/', async (req, res) => {
  const { name, email } = req.body ?? {};
  const student = await Student.create({ name, email });
  res.status(201).json(student);
});

// GET /api/students/:id
router.get('/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) throw new HttpError(404, 'Student not found');
  res.json(student);
});

// GET /api/students/:id/bookings?upcoming=true
router.get('/:id/bookings', async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) throw new HttpError(404, 'Student not found');

  const filter = { student: student._id };
  if (req.query.upcoming === 'true') {
    filter.date = { $gte: todayUTC() };
    filter.status = 'booked';
  }

  const bookings = await Booking.find(filter)
    .populate('library', 'name floor')
    .sort({ date: req.query.upcoming === 'true' ? 1 : -1, timeHr: 1 });
  res.json(bookings);
});

module.exports = router;
