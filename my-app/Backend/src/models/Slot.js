const { Schema, model } = require('mongoose');

// The live seat count for one library, on one date, at one hour.
// Slots are created on first booking, so an hour with no slot document has all seats free.
const slotSchema = new Schema({
  library: { type: Schema.Types.ObjectId, ref: 'Library', required: true },
  date: { type: Date, required: true },
  timeHr: { type: Number, required: true, min: 0, max: 23 },
  currentAvailable: { type: Number, required: true, min: 0 },
});

slotSchema.index({ library: 1, date: 1, timeHr: 1 }, { unique: true });

module.exports = model('Slot', slotSchema);
