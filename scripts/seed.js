// scripts/seed.js - adds sample profiles. Run with: npm run seed
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Profile = require('../models/Profile');

const samples = [
  { name: 'Maya Chen',     age: 24, sex: 'female', heightCm: 165, weightKg: 62, activity: 'moderate',  goal: 'maintain' },
  { name: 'Jordan Singh',  age: 29, sex: 'male',   heightCm: 180, weightKg: 92, activity: 'light',     goal: 'lose' },
  { name: 'Amara Okafor',  age: 21, sex: 'female', heightCm: 170, weightKg: 58, activity: 'active',    goal: 'gain' },
  { name: 'Liam Tremblay', age: 35, sex: 'male',   heightCm: 175, weightKg: 78, activity: 'sedentary', goal: 'maintain' }
];

(async () => {
  await connectDB();
  for (const s of samples) await Profile.create(s);
  console.log('Seeded ' + samples.length + ' profiles');
  await mongoose.disconnect();
})();
