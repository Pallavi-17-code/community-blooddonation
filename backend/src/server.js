const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:5000' }));
app.use(express.json());

// Routes
app.use('/api/donors',    require('./routes/donors'));
app.use('/api/requests',  require('./routes/requests'));
app.use('/api/camps',     require('./routes/camps'));
app.use('/api/inventory', require('./routes/inventory'));
app.use('/api/dashboard', require('./routes/dashboard'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK' }));

// Connect MongoDB & Start
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected');
    app.listen(process.env.PORT, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  })
  .catch(err => {
    console.error('sMongoDB Error:', err.message);
    process.exit(1);
  });