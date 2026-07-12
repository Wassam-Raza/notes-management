const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

// Add a root route so it doesn't show "Cannot GET /"
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Temporary route to test Database connection without needing Postman
app.get('/api/test-db', async (req, res) => {
  const mongoose = require('mongoose');
  const state = mongoose.connection.readyState;
  const states = {
    0: 'Disconnected',
    1: 'Connected',
    2: 'Connecting',
    3: 'Disconnecting',
  };
  res.json({ 
    database_status: states[state] || 'Unknown',
    message: state === 1 ? 'Backend is successfully fetching data from MongoDB!' : 'Backend cannot connect to MongoDB. Check your MONGO_URI.'
  });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
}

// Export the Express API
module.exports = app;
