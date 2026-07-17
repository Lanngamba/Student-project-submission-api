require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const projectRoutes = require('./routes/projectRoutes');
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(requestLogger);

// Routes
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Student Project Submission Management API is running',
  });
});

app.use('/api/projects', projectRoutes);

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Centralized error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
