const express = require('express');
const cors = require('cors');

const dashboardRoutes = require('./routes/dashboard.routes');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', dashboardRoutes);

// Health check
app.get('/', (req, res) => {
  res.send('Dashboard API running 🚀');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
