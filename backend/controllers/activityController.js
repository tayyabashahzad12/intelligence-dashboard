const Activity = require('../models/Activity');

const getUserActivity = async (req, res) => {
  try {
    const activities = await Activity.find({ userId: req.user._id }).populate('toolId').sort({ timestamp: -1 }).limit(50);
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllActivities = async (req, res) => {
  try {
    const activities = await Activity.find().populate('userId', 'name email').populate('toolId', 'name').sort({ timestamp: -1 }).limit(100);
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const logActivity = async (req, res) => {
  try {
    const { actionType, details } = req.body;
    const activity = await Activity.create({ userId: req.user._id, actionType, details });
    res.json(activity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUserActivity, getAllActivities, logActivity };