/**
 * config/db.js
 * Connects Mongoose to MongoDB Atlas using the URI from config.js.
 */
const mongoose = require('mongoose');
const config = require('./config');

async function connectDB() {
  try {
    await mongoose.connect(config.mongoUri);
    console.log('MongoDB connected');
  } catch (err) {
    // Log only the message - never print the URI (it contains the password)
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
