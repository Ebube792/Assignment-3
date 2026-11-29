// models/Profile.js
// The shape of one document in the "profiles" collection, plus the calorie maths.
const mongoose = require('mongoose');

// How active the person is (multiplies resting calories)
const ACTIVITY = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725 };

// Calories added or removed per day for each goal
const GOAL = { lose: -500, maintain: 0, gain: 300 };

const profileSchema = new mongoose.Schema(
  {
    // Fields the user types in (with validation messages)
    name:     { type: String, required: [true, 'Name is required'], trim: true, minlength: [2, 'Name needs at least 2 characters'], maxlength: [60, 'Name must be 60 characters or less'] },
    age:      { type: Number, required: [true, 'Age is required'], min: [13, 'Age must be 13 or older'], max: [100, 'Age must be 100 or less'] },
    sex:      { type: String, required: [true, 'Choose male or female'], enum: { values: ['male', 'female'], message: 'Choose male or female' } },
    heightCm: { type: Number, required: [true, 'Height is required'], min: [120, 'Height must be at least 120 cm'], max: [230, 'Height must be 230 cm or less'] },
    weightKg: { type: Number, required: [true, 'Weight is required'], min: [30, 'Weight must be at least 30 kg'], max: [300, 'Weight must be 300 kg or less'] },
    activity: { type: String, required: [true, 'Choose an activity level'], enum: { values: Object.keys(ACTIVITY), message: 'Choose an activity level' } },
    goal:     { type: String, required: [true, 'Choose a goal'], enum: { values: Object.keys(GOAL), message: 'Choose a goal' } },

    // Fields the server works out (never taken from the form)
    bmr: Number,            // calories burned at rest
    targetCalories: Number  // daily calorie target
  },
  { timestamps: true } // adds createdAt and updatedAt
);

// Runs before every save: work out the calories.
// Formula: Mifflin-St Jeor equation (Mifflin et al., 1990), a published formula.
profileSchema.pre('validate', function (next) {
  if (ACTIVITY[this.activity] !== undefined && GOAL[this.goal] !== undefined &&
      this.age && this.heightCm && this.weightKg) {
    const bmr = 10 * this.weightKg + 6.25 * this.heightCm - 5 * this.age + (this.sex === 'male' ? 5 : -161);
    const target = bmr * ACTIVITY[this.activity] + GOAL[this.goal];
    this.bmr = Math.round(bmr);
    this.targetCalories = Math.max(1200, Math.round(target)); // never below 1200 for safety
  }
  next();
});

module.exports = mongoose.model('Profile', profileSchema);
