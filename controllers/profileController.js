// controllers/profileController.js
// The logic for Create, Read, Update and Delete.
const Profile = require('../models/Profile');

// Only these form fields are saved (so nobody can sneak in other fields)
const FIELDS = ['name', 'age', 'sex', 'heightCm', 'weightKg', 'activity', 'goal'];
function pick(body) {
  const data = {};
  FIELDS.forEach(f => { data[f] = body[f]; });
  return data;
}

// Turn a Mongoose validation error into a list of messages
function errorList(err) {
  return err.name === 'ValidationError' ? Object.values(err.errors).map(e => e.message) : null;
}

// READ: show all profiles
exports.list = async (req, res, next) => {
  try {
    const profiles = await Profile.find().sort({ createdAt: -1 });
    res.render('profiles/index', { title: 'Profiles', profiles });
  } catch (err) { next(err); }
};

// CREATE: show the empty form
exports.newForm = (req, res) => {
  res.render('profiles/new', { title: 'New profile', profile: {}, errors: null });
};

// CREATE: save the form
exports.create = async (req, res, next) => {
  try {
    await Profile.create(pick(req.body));
    res.redirect('/profiles');
  } catch (err) {
    const errors = errorList(err);
    if (!errors) return next(err);
    res.status(400).render('profiles/new', { title: 'New profile', profile: req.body, errors });
  }
};

// UPDATE: show the form filled in
exports.editForm = async (req, res, next) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) return next();
    res.render('profiles/edit', { title: 'Edit profile', profile, errors: null });
  } catch (err) { next(err); }
};

// UPDATE: save the changes
exports.update = async (req, res, next) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) return next();
    profile.set(pick(req.body));
    await profile.save(); // checks the rules and recalculates calories
    res.redirect('/profiles');
  } catch (err) {
    const errors = errorList(err);
    if (!errors) return next(err);
    res.status(400).render('profiles/edit', { title: 'Edit profile', profile: { ...req.body, _id: req.params.id }, errors });
  }
};

// DELETE: remove one profile
exports.remove = async (req, res, next) => {
  try {
    await Profile.findByIdAndDelete(req.params.id);
    res.redirect('/profiles');
  } catch (err) { next(err); }
};
