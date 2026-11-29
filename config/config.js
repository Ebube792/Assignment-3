// config/config.js
// Reads the settings (including the database password) from the .env file.
// This keeps secrets out of app.js and out of GitHub.
require('dotenv').config();

const config = {
  port: process.env.PORT || 3000,
  mongoUri: process.env.MONGODB_URI
};

if (!config.mongoUri) {
  console.error('Missing MONGODB_URI. Copy .env.example to .env and add my username and password for your MongoDB database.');
  process.exit(1);
}

module.exports = config;
