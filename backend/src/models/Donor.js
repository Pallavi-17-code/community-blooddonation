const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  email:     { type: String, required: true, unique: true },
  phone:     { type: String, required: true },
  bloodType: { type: String, required: true, enum: ['A+','A-','B+','B-','AB+','AB-','O+','O-'] },
  city:      { type: String, required: true },
  address:   { type: String },
  dob:       { type: Date },
  lastDonated: { type: Date },
  totalDonations: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true },
  registeredAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Donor', donorSchema);