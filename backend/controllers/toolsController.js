const Tool = require('../models/Tool');
const User = require('../models/User');
const Activity = require('../models/Activity');

const getTools = async (req, res) => {
  try {
    const { search, category } = req.query;
    let query = {};
    if (search) query.$or = [{ name: { $regex: search, $options: 'i' } }, { description: { $regex: search, $options: 'i' } }];
    if (category) query.category = category;
    const tools = await Tool.find(query);
    res.json(tools);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getToolById = async (req, res) => {
  try {
    const tool = await Tool.findById(req.params.id);
    if (!tool) return res.status(404).json({ message: 'Tool not found' });
    if (req.user) await Activity.create({ userId: req.user._id, toolId: tool._id, actionType: 'view', details: `Viewed ${tool.name}` });
    res.json(tool);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const bookmarkTool = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const toolId = req.params.id;
    if (user.bookmarks.includes(toolId)) {
      user.bookmarks = user.bookmarks.filter(id => id.toString() !== toolId);
      await user.save();
      await Activity.create({ userId: user._id, toolId, actionType: 'bookmark', details: 'Removed bookmark' });
      res.json({ message: 'Bookmark removed', bookmarked: false });
    } else {
      user.bookmarks.push(toolId);
      await user.save();
      await Activity.create({ userId: user._id, toolId, actionType: 'bookmark', details: 'Added bookmark' });
      res.json({ message: 'Bookmark added', bookmarked: true });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookmarks = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('bookmarks');
    res.json(user.bookmarks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createTool = async (req, res) => {
  try {
    const tool = await Tool.create(req.body);
    res.status(201).json(tool);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTool = async (req, res) => {
  try {
    const tool = await Tool.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(tool);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTool = async (req, res) => {
  try {
    await Tool.findByIdAndDelete(req.params.id);
    res.json({ message: 'Tool deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCategories = async (req, res) => {
  try {
    const categories = await Tool.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTools, getToolById, bookmarkTool, getBookmarks, createTool, updateTool, deleteTool, getCategories };