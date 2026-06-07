const mongoose = require('mongoose');

const campSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  location:   { type: String, required: true },
  city:       { type: String, required: true },
  date:       { type: Date, required: true },
  organizer:  { type: String },
  capacity:   { type: Number, default: 100 },
  registered: { type: Number, default: 0 },
  status:     { type: String, default: 'Upcoming', enum: ['Upcoming','Ongoing','Completed','Cancelled'] },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Camp', campSchema);