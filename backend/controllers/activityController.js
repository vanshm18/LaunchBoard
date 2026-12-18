const Activity = require("../models/activity");

// Add a new activity
const addActivity = async (req, res, next) => {
  try {
    const { type, description, relatedModel, relatedId } = req.body;

    const activity = await Activity.create({
      type,
      description,
      relatedModel,
      relatedId,
      user: req.user.id,
    });

    res.status(201).json(activity);
  } 
  catch (error) {
    next(error);
  }
};

// Get all activities
const getActivities = async (req, res, next) => {
  try {
    const activities = await Activity.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(activities);
  } 
  catch (error) {
    next(error);
  }
};

// Update an activity
const updateActivity = async (req, res, next) => {
  try {
    const { type, description, relatedModel, relatedId } = req.body;

    const activity = await Activity.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        type,
        description,
        relatedModel,
        relatedId,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!activity) {
      return res.status(404).json({ message: "Activity not found" });
    }

    res.status(200).json(activity);
  } 
  catch (error) {
    next(error);
  }
};

// Delete an activity
const deleteActivity = async (req, res, next) => {
  try {
    const activity = await Activity.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!activity) {
      return res.status(404).json({ message: "Activity not found" });
    }

    res.status(200).json({ message: "Activity deleted successfully" });
  } 
  catch (error) {
    next(error);
  }
};

module.exports = {
  addActivity,
  getActivities,
  updateActivity,
  deleteActivity,
};
