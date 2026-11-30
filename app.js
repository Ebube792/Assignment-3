// app.js - starts the Real Lab website.
// No passwords here: they come from config/config.js, which reads the .env file.
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const config = require('./config/config');
const connectDB = require('./config/db');

const app = express();

// EJS templates live in /views
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Helmet adds safe security headers (CSP is off so the Bootstrap CDN can load)
app.use(helmet({ contentSecurityPolicy: false }));

app.use(express.urlencoded({ extended: false })); // reads form data
app.use(express.static(path.join(__dirname, 'public'))); // css and images

// Lets the header highlight the current page
app.use((req, res, next) => { res.locals.currentPath = req.path; next(); });

// Routes
app.use('/', require('./routes/index'));
app.use('/profiles', require('./routes/profiles'));

// Page not found
app.use((req, res) => {
  res.status(404).render('error', { title: 'Not found', message: "We couldn't find that page." });
});

// Any other error (a bad id also lands here and shows as "not found")
app.use((err, req, res, next) => {
  if (err.name === 'CastError') {
    return res.status(404).render('error', { title: 'Not found', message: "We couldn't find that profile." });
  }
  console.error(err);
  res.status(500).render('error', { title: 'Error', message: 'Something went wrong.' });
});

// Connect to the database first, then start listening
if (require.main === module) {
  connectDB().then(() => {
    app.listen(config.port, () => console.log('Real Lab running on http://localhost:' + config.port));
  });
}

module.exports = app;
