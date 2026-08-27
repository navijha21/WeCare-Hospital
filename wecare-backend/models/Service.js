const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true }, // e.g. "opd"
  name: { type: String, required: true },
  desc: String,
  price: String,
  icon: String,
});

module.exports = mongoose.model('Service', serviceSchema);
