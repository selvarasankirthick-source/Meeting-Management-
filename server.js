const express = require('express');
const cors = require('cors');
const meetingsRoutes = require('./routes/meetings');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api/meetings', meetingsRoutes);

// Test route (for quick check in browser)
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello, your server is working!' });
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
