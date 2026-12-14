const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const PORT = process.env.PORT || 3001;

// MongoDB URI hardcoded (same DB name as used in seed.js)
const MONGO_URI = 'mongodb://localhost:27017/booksDB';

// 1) App + middleware
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// 2) Routes
const booksRoute = require('./routes/books.routes');
app.use('/api/books', booksRoute);

// 3) Basic error handler (controllers call next(err))
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ statusCode: 500, message: 'Internal server error' });
});

// 4) Connect to MongoDB, then start the server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB:', MONGO_URI);
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
