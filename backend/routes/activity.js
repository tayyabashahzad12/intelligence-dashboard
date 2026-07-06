const express = require('express');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { getUserActivity, getAllActivities, logActivity } = require('../controllers/activityController');

const router = express.Router();

router.get('/user', protect, getUserActivity);
router.get('/all', protect, adminOnly, getAllActivities);
router.post('/log', protect, logActivity);

module.exports = router;