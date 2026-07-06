const mongoose = require('mongoose');

const toolSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  category: { type: String, required: true, enum: ['Network Monitoring', 'DNS Tools', 'Security', 'Performance', 'Cloud Infrastructure', 'API Testing', 'Load Balancing', 'Firewall', 'VPN', 'Traffic Analysis'] },
  description: { type: String, required: true },
  link: { type: String, required: true },
  tags: [String],
  icon: { type: String, default: '🔧' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Tool', toolSchema);