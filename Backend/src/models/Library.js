const { Schema, model } = require('mongoose');

const wholeNumber = { validator: Number.isInteger, message: '{PATH} must be a whole number' };

const librarySchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    floor: { type: Number, required: true, validate: wholeNumber },
    maxCapacity: { type: Number, required: true, min: 1, validate: wholeNumber },
    // Bookable hours: openHour up to (not including) closeHour. 8 and 22 = 8:00 to 22:00.
    openHour: { type: Number, default: 8, min: 0, max: 23, validate: wholeNumber },
    closeHour: { type: Number, default: 22, min: 1, max: 24, validate: wholeNumber },
  },
  { timestamps: true }
);

librarySchema.index({ name: 1, floor: 1 }, { unique: true });

librarySchema.pre('validate', function () {
  if (this.openHour >= this.closeHour) {
    this.invalidate('closeHour', 'closeHour must be later than openHour');
  }
});

module.exports = model('Library', librarySchema);
