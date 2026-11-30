// routes/index.js
// The home (splash) page.
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.render('index', { title: 'Home' }));

module.exports = router;
