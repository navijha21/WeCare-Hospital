const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    patientName: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true, enum: ['male', 'female', 'other'] },
    mobile: { type: String, required: true },
    email: { type: String },
    address: { type: String },

    serviceId: { type: String, required: true },   // e.g. "opd", "ct_mri"
    departmentId: { type: String, required: true }, // e.g. "cardiology"
    doctorName: { type: String, required: true },

    preferredDate: { type: String, required: true }, // yyyy-mm-dd
    timeSlot: { type: String, required: true },      // "morning" | "afternoon" | "evening"

    abhaId: { type: String },
    claimingScheme: { type: Boolean, default: false },
    schemeName: { type: String },

    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      default: null,
    },
    doctorNotes: { type: String, default: '' },
    prescription: { type: String, default: '' },

    status: {
      type: String,
      default: 'pending',
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

module.exports = mongoose.model('Appointment', appointmentSchema);
