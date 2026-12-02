const express = require('express');
const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Library = require('../models/Library');
const Student = require('../models/Student');
const Slot = require('../models/Slot');
const HttpError = require('../utils/httpError');
const { ensureSlot } = require('../utils/slots');
const { parseDate, parseHour, isPastHour } = require('../utils/dates');

const router = express.Router();
const POPULATE = [
  { path: 'student', select: 'name email' },
  { path: 'library', select: 'name floor' },
];

// GET /api/bookings?libraryId=...&date=2026-11-18&status=booked
router.get('/', async (req, res) => {
  const filter = {};
  if (req.query.libraryId) filter.library = req.query.libraryId;
  if (req.query.studentId) filter.student = req.query.studentId;
  if (req.query.date) filter.date = parseDate(req.query.date);
  if (req.query.status) filter.status = req.query.status;

  const bookings = await Booking.find(filter).populate(POPULATE).sort({ date: -1, timeHr: 1 }).limit(500);
  res.json(bookings);
});

// GET /api/bookings/:id
router.get('/:id', async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate(POPULATE);
  if (!booking) throw new HttpError(404, 'Booking not found');
  res.json(booking);
});

// POST /api/bookings  { studentId, libraryId, date: "2026-11-18", timeHr: 14 }
// Takes one seat from the slot and records the booking together, in one transaction.
router.post('/', async (req, res) => {
  const { studentId, libraryId, date: dateStr, timeHr } = req.body ?? {};
  if (!studentId || !libraryId || !dateStr || timeHr === undefined) {
    throw new HttpError(400, 'studentId, libraryId, date and timeHr are required');
  }
  const date = parseDate(dateStr);
  const hour = parseHour(timeHr);

  const [student, library] = await Promise.all([
    Student.findById(studentId),
    Library.findById(libraryId),
  ]);
  if (!student) throw new HttpError(404, 'Student not found');
  if (!library) throw new HttpError(404, 'Library not found');
  if (hour < library.openHour || hour >= library.closeHour) {
    throw new HttpError(400, `${library.name} is only bookable from ${library.openHour}:00 to ${library.closeHour}:00`);
  }
  if (isPastHour(date, hour)) throw new HttpError(400, 'That hour has already passed');

  await ensureSlot(library, date, hour);

  const session = await mongoose.startSession();
  let booking;
  try {
    await session.withTransaction(async () => {
      const slot = await Slot.findOneAndUpdate(
        { library: library._id, date, timeHr: hour, currentAvailable: { $gt: 0 } },
        { $inc: { currentAvailable: -1 } },
        { new: true, session }
      );
      if (!slot) throw new HttpError(409, 'That hour is fully booked');

      [booking] = await Booking.create(
        [{ student: student._id, library: library._id, date, timeHr: hour }],
        { session }
      );
    });
  } finally {
    await session.endSession();
  }

  await booking.populate(POPULATE);
  res.status(201).json(booking);
});

// Moves a booking from one status to another. If freeSeat is true, gives the seat back.
async function changeStatus(id, from, to, { freeSeat = false } = {}) {
  const session = await mongoose.startSession();
  let booking;
  try {
    await session.withTransaction(async () => {
      booking = await Booking.findOneAndUpdate(
        { _id: id, status: from },
        { status: to, active: Booking.ACTIVE_STATUSES.includes(to) },
        { new: true, session }
      );
      if (!booking) {
        const existing = await Booking.findById(id).session(session);
        if (!existing) throw new HttpError(404, 'Booking not found');
        throw new HttpError(409, `Booking is "${existing.status}", so it can't be marked "${to}"`);
      }
      if (freeSeat) {
        await Slot.updateOne(
          { library: booking.library, date: booking.date, timeHr: booking.timeHr },
          { $inc: { currentAvailable: 1 } },
          { session }
        );
      }
    });
  } finally {
    await session.endSession();
  }
  return booking.populate(POPULATE);
}

// PATCH /api/bookings/:id/cancel   gives the seat back
router.patch('/:id/cancel', async (req, res) => {
  res.json(await changeStatus(req.params.id, 'booked', 'cancelled', { freeSeat: true }));
});

// PATCH /api/bookings/:id/checkin   student actually showed up
router.patch('/:id/checkin', async (req, res) => {
  res.json(await changeStatus(req.params.id, 'booked', 'checked_in'));
});

// PATCH /api/bookings/:id/no-show   student never came
router.patch('/:id/no-show', async (req, res) => {
  res.json(await changeStatus(req.params.id, 'booked', 'no_show'));
});

module.exports = router;
