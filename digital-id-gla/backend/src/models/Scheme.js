const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  benefits: { type: String, required: true },
  eligibility: {
    minAge: { type: Number, default: 0 },
    maxAge: { type: Number, default: 150 },
    maxIncome: { type: Number, default: 999999999 },
    occupations: [{ type: String }] // eg. ['Farmer', 'Student'], empty means all
  }
}, { timestamps: true });

module.exports = mongoose.model('Scheme', schemeSchema);
