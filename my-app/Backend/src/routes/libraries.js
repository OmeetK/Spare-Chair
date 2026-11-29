const express = require('express');
const Library = require('../models/Library');
const Slot = require('../models/Slot');
const Booking = require('../models/Booking');
const HttpError = require('../utils/httpError');
const { DAYS, DAY_MS, parseDate, formatDate, todayUTC, isPastHour } = require('../utils/dates');

const router = express.Router();
const EDITABLE = ['name', 'floor', 'maxCapacity', 'openHour', 'closeHour'];

function pick(body = {}) {
  return Object.fromEntries(EDITABLE.filter((k) => body[k] !== undefined).map((k) => [k, body[k]]));
}

async function findLibrary(id) {
  const library = await Library.findById(id);
  if (!library) throw new HttpError(404, 'Library not found');
  return library;
}

function summary(lib) {
  return {
    _id: lib._id,
    name: lib.name,
    floor: lib.floor,
    maxCapacity: lib.maxCapacity,
    openHour: lib.openHour,
    closeHour: lib.closeHour,
  };
}

// GET /api/libraries
router.get('/', async (req, res) => {
  res.json(await Library.find().sort({ name: 1, floor: 1 }));
});

// POST /api/libraries  { name, floor, maxCapacity, openHour?, closeHour? }
router.post('/', async (req, res) => {
  const library = await Library.create(pick(req.body));
  res.status(201).json(library);
});

// GET /api/libraries/:id
router.get('/:id', async (req, res) => {
  res.json(await findLibrary(req.params.id));
});

// PATCH /api/libraries/:id
router.patch('/:id', async (req, res) => {
  const library = await findLibrary(req.params.id);
  const oldCapacity = library.maxCapacity;
  library.set(pick(req.body));
  await library.save();

  // If capacity changed, shift the seat counts of today's and future slots by the same amount.
  const diff = library.maxCapacity - oldCapacity;
  if (diff !== 0) {
    await Slot.updateMany({ library: library._id, date: { $gte: todayUTC() } }, [
      { $set: { currentAvailable: { $max: [0, { $add: ['$currentAvailable', diff] }] } } },
    ]);
  }
  res.json(library);
});

// DELETE /api/libraries/:id  (only allowed if it has never been booked)
router.delete('/:id', async (req, res) => {
  const library = await findLibrary(req.params.id);
  if (await Booking.exists({ library: library._id })) {
    throw new HttpError(409, 'This library has bookings, so it cannot be deleted');
  }
  await Slot.deleteMany({ library: library._id });
  await library.deleteOne();
  res.status(204).end();
});

// GET /api/libraries/:id/slots?date=2026-11-18
// Seats left for every open hour on that date.
router.get('/:id/slots', async (req, res) => {
  const library = await findLibrary(req.params.id);
  const date = req.query.date ? parseDate(req.query.date) : todayUTC();

  const slots = await Slot.find({ library: library._id, date }).lean();
  const availableByHour = new Map(slots.map((s) => [s.timeHr, s.currentAvailable]));

  const hours = [];
  for (let hour = library.openHour; hour < library.closeHour; hour++) {
    const available = availableByHour.get(hour) ?? library.maxCapacity;
    hours.push({
      hour,
      available,
      booked: library.maxCapacity - available,
      maxCapacity: library.maxCapacity,
      isFull: available === 0,
      isPast: isPastHour(date, hour),
    });
  }

  res.json({ library: summary(library), date: formatDate(date), slots: hours });
});

// GET /api/libraries/:id/forecast?day=monday&weeks=4
// Expected number of students per hour, averaged over the last `weeks` weeks.
// Leave out `day` to get all 7 days.
router.get('/:id/forecast', async (req, res) => {
  const library = await findLibrary(req.params.id);

  const weeks = req.query.weeks === undefined ? 4 : Number(req.query.weeks);
  if (!Number.isInteger(weeks) || weeks < 1 || weeks > 52) {
    throw new HttpError(400, 'weeks must be a whole number from 1 to 52');
  }

  let dayIndexes = [0, 1, 2, 3, 4, 5, 6];
  if (req.query.day) {
    const index = DAYS.indexOf(String(req.query.day).toLowerCase());
    if (index === -1) throw new HttpError(400, `day must be one of: ${DAYS.join(', ')}`);
    dayIndexes = [index];
  }

  // The window is exactly `weeks` full weeks before today, so every weekday appears `weeks` times.
  const to = todayUTC();
  const from = new Date(to.getTime() - weeks * 7 * DAY_MS);

  const rows = await Booking.aggregate([
    {
      $match: {
        library: library._id,
        date: { $gte: from, $lt: to },
        status: { $in: Booking.ACTIVE_STATUSES },
      },
    },
    {
      $group: {
        _id: { dow: { $dayOfWeek: '$date' }, hour: '$timeHr' }, // $dayOfWeek: 1 = Sunday
        total: { $sum: 1 },
      },
    },
  ]);

  const totals = new Map(rows.map((r) => [`${r._id.dow - 1}-${r._id.hour}`, r.total]));

  const days = dayIndexes.map((d) => {
    const hours = [];
    for (let hour = library.openHour; hour < library.closeHour; hour++) {
      // Divide by weeks (not $avg) so hours with zero bookings count as zero.
      const expected = Math.round(((totals.get(`${d}-${hour}`) || 0) / weeks) * 10) / 10;
      hours.push({
        hour,
        expected,
        percentFull: Math.round((expected / library.maxCapacity) * 100),
      });
    }
    return { day: DAYS[d], hours };
  });

  res.json({
    library: summary(library),
    weeks,
    from: formatDate(from),
    to: formatDate(new Date(to.getTime() - DAY_MS)),
    days,
  });
});

module.exports = router;
