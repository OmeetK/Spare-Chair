// Fills the database with sample libraries, students and 4 weeks of past bookings,
// so the forecast graph has data straight away.
//   npm run seed         only runs if the database is empty
//   npm run seed:reset   wipes everything first

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const Library = require('../src/models/Library');
const Student = require('../src/models/Student');
const Slot = require('../src/models/Slot');
const Booking = require('../src/models/Booking');
const { todayUTC, DAY_MS } = require('../src/utils/dates');

const WEEKS = 4;

const LIBRARIES = [
  { name: 'Main Library', floor: 1, maxCapacity: 30 },
  { name: 'Main Library', floor: 2, maxCapacity: 25 },
  { name: 'Science Library', floor: 1, maxCapacity: 20 },
  { name: 'Engineering Library', floor: 3, maxCapacity: 15 },
];

const FIRST = ['Alex', 'Sam', 'Jordan', 'Taylor', 'Riley', 'Casey', 'Morgan', 'Jamie', 'Avery', 'Quinn', 'Drew', 'Parker'];
const LAST = ['Smith', 'Nguyen', 'Patel', 'Garcia', 'Okafor', 'Chen', 'Martin', 'Ali', 'Brown', 'Kim'];

// How busy each hour is (share of capacity), 8:00 to 21:00. Peaks after lunch and in the evening.
const HOUR_CURVE = {
  8: 0.15, 9: 0.3, 10: 0.5, 11: 0.6, 12: 0.55, 13: 0.75, 14: 0.85,
  15: 0.8, 16: 0.65, 17: 0.5, 18: 0.6, 19: 0.75, 20: 0.6, 21: 0.3,
};
// Sunday ... Saturday
const DAY_FACTOR = [0.5, 1.0, 1.0, 0.95, 0.9, 0.6, 0.45];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function randomStatus() {
  const r = Math.random();
  if (r < 0.85) return 'checked_in';
  if (r < 0.95) return 'no_show';
  return 'cancelled';
}

async function main() {
  await connectDB();

  if (process.argv.includes('--reset')) {
    await Promise.all([Library, Student, Slot, Booking].map((M) => M.deleteMany({})));
    console.log('Cleared existing data');
  } else if (await Library.exists({})) {
    console.log('Database already has data. Run "npm run seed:reset" to wipe it and reseed.');
    return;
  }

  await Promise.all([Library, Student, Slot, Booking].map((M) => M.syncIndexes()));

  const libraries = await Library.insertMany(LIBRARIES);

  const studentDocs = [];
  for (const first of FIRST) {
    for (const last of LAST) {
      studentDocs.push({
        name: `${first} ${last}`,
        email: `${first}.${last}@school.ca`.toLowerCase(),
      });
    }
  }
  const students = await Student.insertMany(studentDocs);

  const today = todayUTC();
  const bookings = [];

  for (let daysAgo = WEEKS * 7; daysAgo >= 1; daysAgo--) {
    const date = new Date(today.getTime() - daysAgo * DAY_MS);
    const dayFactor = DAY_FACTOR[date.getUTCDay()];

    for (let hour = 8; hour < 22; hour++) {
      // Each student can only be in one library per hour, so share one shuffled list across libraries.
      const pool = shuffle(students);
      let next = 0;

      for (const lib of libraries) {
        const noise = 0.75 + Math.random() * 0.5;
        const count = Math.min(lib.maxCapacity, Math.round(lib.maxCapacity * HOUR_CURVE[hour] * dayFactor * noise));

        for (let i = 0; i < count && next < pool.length; i++) {
          const status = randomStatus();
          bookings.push({
            student: pool[next++]._id,
            library: lib._id,
            date,
            timeHr: hour,
            status,
            active: Booking.ACTIVE_STATUSES.includes(status),
            createdAt: new Date(date.getTime() - Math.random() * 3 * DAY_MS),
          });
        }
      }
    }
  }

  for (let i = 0; i < bookings.length; i += 2000) {
    await Booking.insertMany(bookings.slice(i, i + 2000), { timestamps: false });
  }

  console.log(`Created ${libraries.length} libraries, ${students.length} students, ${bookings.length} past bookings`);
  console.log('Try: GET /api/libraries/' + libraries[0]._id + '/forecast?day=monday');
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
