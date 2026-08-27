const mongoose = require('mongoose');

// Doctors are embedded directly inside their department,
// matching how your frontend's hospitalData is structured.
const doctorSubSchema = new mongoose.Schema(
  {
    name: String,
    title: String,
    qual: String,
    exp: String,
  },
  { _id: false }
);

const departmentSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true }, // e.g. "cardiology"
  name: { type: String, required: true },
  icon: String,
  isEmergency: { type: Boolean, default: false },
  desc: String,
  doctors: [doctorSubSchema],
});

module.exports = mongoose.model('Department', departmentSchema);
