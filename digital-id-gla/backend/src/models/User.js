const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  income: { type: Number, required: true },
  occupation: { type: String, required: true },
  documents: [{
    type: { type: String, enum: ['Aadhaar', 'PAN', 'Ration Card'] },
    filename: String,
    path: String,
    verified: { type: Boolean, default: false }
  }]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
