const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    title: {
      type: String,
      required: true,
    },
    qual: {
      type: String,
      required: true,
    },
    exp: {
      type: String,
      required: true,
    },
    departmentId: {
      type: String,
      required: true, // slug e.g. "cardiology"
    },
    deptName: {
      type: String,
      required: true, // display name e.g. "Cardiology"
    },
    availableDays: {
      type: [String],
      default: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    },
    availableSlots: {
      type: [String],
      default: ['morning', 'afternoon', 'evening'],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    consultationFee: {
      type: Number,
      default: 800,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Doctor', doctorSchema);
