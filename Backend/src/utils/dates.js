const HttpError = require('./httpError');

const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const DAY_MS = 24 * 60 * 60 * 1000;

// Dates are stored as midnight UTC of the calendar day, e.g. "2026-11-18" -> 2026-11-18T00:00:00Z.
// That way a booking's day never shifts because of time zones.
function parseDate(str) {
  if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    throw new HttpError(400, 'date must be in YYYY-MM-DD format');
  }
  const [y, m, d] = str.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) {
    throw new HttpError(400, `${str} is not a real date`);
  }
  return date;
}

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

// Today's calendar date in the server's time zone (TZ in .env), stored as midnight UTC.
function todayUTC() {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

// True once the hour-long slot has finished.
function isPastHour(date, hour) {
  const slotEnd = new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), hour + 1);
  return slotEnd.getTime() <= Date.now();
}

function parseHour(value) {
  const hour = Number(value);
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
    throw new HttpError(400, 'timeHr must be a whole number from 0 to 23');
  }
  return hour;
}

module.exports = { DAYS, DAY_MS, parseDate, formatDate, todayUTC, isPastHour, parseHour };
