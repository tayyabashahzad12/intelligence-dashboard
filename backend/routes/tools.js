const express = require('express');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { getTools, getToolById, bookmarkTool, getBookmarks, createTool, updateTool, deleteTool, getCategories } = require('../controllers/toolsController');

const router = express.Router();

router.get('/', protect, getTools);
router.get('/categories', protect, getCategories);
router.get('/bookmarks', protect, getBookmarks);
router.get('/:id', protect, getToolById);
router.post('/bookmark/:id', protect, bookmarkTool);
router.post('/', protect, adminOnly, createTool);
router.put('/:id', protect, adminOnly, updateTool);
router.delete('/:id', protect, adminOnly, deleteTool);

module.exports = router;