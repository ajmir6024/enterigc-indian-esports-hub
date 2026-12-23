const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: 80
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email']
    },
    gamertag: {
      type: String,
      required: [true, 'Gamertag is required'],
      trim: true,
      maxlength: 32
    },
    age: {
      type: Number,
      required: true,
      min: 13,
      max: 45
    },
    primaryGame: {
      type: String,
      enum: [
        'BGMI',
        'Free Fire MAX',
        'Clash of Clans',
        'Call of Duty: Mobile',
        'Mobile Legends',
        'Pokemon UNITE',
        'VALORANT',
        'Counter-Strike 2',
        'League of Legends',
        'Rocket League',
        'Dota 2',
        'EA Sports FC',
        'Esports Business / Media'
      ],
      required: true
    },
    currentRank: {
      type: String,
      trim: true,
      required: true,
      maxlength: 60
    },
    trackInterest: {
      type: String,
      enum: ['Competitive Player Track', 'Dual Athlete & Industry Track', 'Esports Industry & Management'],
      required: true
    },
    weeklyHours: {
      type: Number,
      min: 2,
      max: 60,
      default: 15
    },
    vodLink: {
      type: String,
      trim: true,
      default: ''
    },
    goals: {
      type: String,
      required: [true, 'Please share your goals'],
      trim: true,
      maxlength: 1200
    },
    status: {
      type: String,
      enum: ['pending', 'reviewing', 'accepted', 'waitlisted'],
      default: 'pending'
    },
    reviewerNotes: {
      type: String,
      trim: true,
      default: ''
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
