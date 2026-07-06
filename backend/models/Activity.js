const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  toolId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tool' },
  actionType: { type: String, enum: ['search', 'view', 'bookmark', 'login', 'logout', 'profile_update'], required: true },
  details: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Activity', activitySchema);