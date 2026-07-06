const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const authRoutes = require('./routes/auth');
const toolsRoutes = require('./routes/tools');
const activityRoutes = require('./routes/activity');
const { seedTools } = require('./seed');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB Connected');
    await seedTools();
  })
  .catch(err => console.error('MongoDB Error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/tools', toolsRoutes);
app.use('/api/activity', activityRoutes);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});
app.get('/auth/:page', (req, res) => {
  res.sendFile(path.join(__dirname, `../frontend/auth/${req.params.page}.html`));
});
app.get('/user/:page', (req, res) => {
  res.sendFile(path.join(__dirname, `../frontend/user/${req.params.page}.html`));
});
app.get('/admin/:page', (req, res) => {
  res.sendFile(path.join(__dirname, `../frontend/admin/${req.params.page}.html`));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});