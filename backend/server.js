const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/drivers', require('./routes/driverRoutes'));
app.use('/api/teams', require('./routes/teamRoutes'));
app.use('/api/races', require('./routes/raceRoutes'));
app.use('/api/news', require('./routes/newsRoutes'));
app.use('/api/favorites', require('./routes/favoriteRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Root route status check
app.get('/api', (req, res) => {
  res.json({ success: true, message: 'Formula 1 Racing API is online' });
});

// Fallback Middlewares
app.use(notFound);
app.use(errorHandler);

// Define server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
