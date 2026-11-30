// routes/profiles.js
// Connects each URL to a controller function.
const express = require('express');
const ctrl = require('../controllers/profileController');
const router = express.Router();

router.get('/', ctrl.list);               // list all profiles
router.get('/new', ctrl.newForm);         // empty form
router.post('/', ctrl.create);            // save new profile
router.get('/:id/edit', ctrl.editForm);   // filled-in form
router.post('/:id/update', ctrl.update);  // save changes
router.post('/:id/delete', ctrl.remove);  // delete

module.exports = router;
