const { Schema, model } = require('mongoose');

const studentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'email is not valid'],
    },
  },
  { timestamps: true }
);

module.exports = model('Student', studentSchema);
