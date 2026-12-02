const Slot = require('../models/Slot');

// Create the slot with every seat free if it doesn't exist yet.
// Two requests can race to create it; the loser hits the unique index, which is fine.
async function ensureSlot(library, date, hour) {
  try {
    await Slot.updateOne(
      { library: library._id, date, timeHr: hour },
      { $setOnInsert: { currentAvailable: library.maxCapacity } },
      { upsert: true }
    );
  } catch (err) {
    if (err.code !== 11000) throw err;
  }
}

module.exports = { ensureSlot };
