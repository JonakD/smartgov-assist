const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  scheme: { type: mongoose.Schema.Types.ObjectId, ref: 'Scheme', required: true },
  status: { type: String, enum: ['Applied', 'Verified', 'Rejected'], default: 'Applied' },
  rejectionReason: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
