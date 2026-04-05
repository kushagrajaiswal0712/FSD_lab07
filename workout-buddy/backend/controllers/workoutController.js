const Workout = require('../models/Workout');
const mongoose = require('mongoose');

// get all workouts
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({}).sort({ createdAt: -1 });
    res.status(200).json(workouts);
  } catch (error) {
    // Handle offline development mode gracefully
    res.status(200).json([]);
  }
}

// create new workout
const createWorkout = async (req, res) => {
  const { title, load, reps } = req.body;

  let emptyFields = [];
  if (!title) emptyFields.push('title');
  if (!load && load !== 0) emptyFields.push('load');
  if (!reps && reps !== 0) emptyFields.push('reps');

  if (emptyFields.length > 0) {
    return res.status(400).json({ error: 'Please fill in all the fields', emptyFields });
  }

  // add doc to db
  try {
    const workout = await Workout.create({ title, load, reps });
    res.status(200).json(workout);
  } catch (error) {
    if (error.name === 'ValidationError') {
      res.status(400).json({ error: 'Please fill all fields', emptyFields });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
}

// delete a workout
const deleteWorkout = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such workout' });
  }

  try {
    const workout = await Workout.findOneAndDelete({ _id: id });

    if (!workout) {
      return res.status(400).json({ error: 'No such workout' });
    }

    res.status(200).json(workout);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  getWorkouts,
  createWorkout,
  deleteWorkout
}
