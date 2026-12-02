const { Schema, model } = require('mongoose');

const STATUSES = ['booked', 'checked_in', 'cancelled', 'no_show'];
const ACTIVE_STATUSES = ['booked', 'checked_in'];

// Bookings are never deleted: the history is what the busyness forecast is built from.
const bookingSchema = new Schema(
  {
    student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    library: { type: Schema.Types.ObjectId, ref: 'Library', required: true },
    date: { type: Date, required: true },
    timeHr: { type: Number, required: true, min: 0, max: 23 },
    status: { type: String, enum: STATUSES, default: 'booked' },
    // true while the booking holds a seat. Used by the unique index below so that
    // a cancelled booking doesn't stop the student from rebooking the same hour.
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// A student can only be in one place per hour.
bookingSchema.index(
  { student: 1, date: 1, timeHr: 1 },
  { unique: true, partialFilterExpression: { active: true } }
);
bookingSchema.index({ library: 1, date: 1, timeHr: 1 });
bookingSchema.index({ library: 1, status: 1, date: 1 });

bookingSchema.pre('save', function () {
  this.active = ACTIVE_STATUSES.includes(this.status);
});

const Booking = model('Booking', bookingSchema);
Booking.STATUSES = STATUSES;
Booking.ACTIVE_STATUSES = ACTIVE_STATUSES;

module.exports = Booking;
