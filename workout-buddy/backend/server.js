const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const workoutRoutes = require('./routes/workouts');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

// routes
app.use('/api/workouts', workoutRoutes);

// connect to db
const port = process.env.PORT || 4000;
const mongoURI = process.env.MONGO_URI || 'YOUR_MONGO_URI';

mongoose.connect(mongoURI)
  .then(() => {
    app.listen(port, () => {
      console.log('connected to db & listening on port', port);
    });
  })
  .catch((error) => {
    // If we fail to connect (like if using the dummy URI), we should still listen so the server doesn't crash immediately for testing the frontend styling.
    console.error('Failed to connect to MongoDB. Using placeholder URI?', error.message);
    app.listen(port, () => {
       console.log('Server running on port without DB', port);
    })
  });
