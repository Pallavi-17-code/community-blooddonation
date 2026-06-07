const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  bloodType: { type: String, required: true, unique: true, enum: ['A+','A-','B+','B-','AB+','AB-','O+','O-'] },
  units:     { type: Number, required: true, default: 0, min: 0 },
  minUnits:  { type: Number, default: 10 },
  maxUnits:  { type: Number, default: 200 },
  lastUpdated: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('BloodInventory', inventorySchema);