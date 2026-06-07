const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  bloodType:  { type: String, required: true, enum: ['A+','A-','B+','B-','AB+','AB-','O+','O-'] },
  units:      { type: Number, required: true, min: 1 },
  urgency:    { type: String, required: true, enum: ['Urgent','Medium','Low'] },
  hospital:   { type: String, required: true },
  city:       { type: String, required: true },
  patientName: { type: String },
  contactPhone: { type: String, required: true },
  status:     { type: String, default: 'Pending', enum: ['Pending','Accepted','Fulfilled','Cancelled'] },
  requestedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('BloodRequest', requestSchema);