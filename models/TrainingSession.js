const mongoose = require('mongoose');

const trainingSessionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    category: {
      type: String,
      enum: ['Scrim', 'VOD Review', 'Aim & Mechanics', 'Industry Workshop', 'Sports Psychology', 'Combine Trial'],
      required: true
    },
    game: {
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
        'Cross-Title'
      ],
      default: 'BGMI'
    },
    coachName: {
      type: String,
      required: true,
      trim: true
    },
    scheduledAt: {
      type: Date,
      required: true
    },
    durationMin: {
      type: Number,
      default: 90,
      min: 30,
      max: 300
    },
    serverRegion: {
      type: String,
      default: 'Main Arena / Discord'
    },
    format: {
      type: String,
      enum: ['Online', 'LAN Lab', 'Hybrid'],
      default: 'Online'
    },
    capacity: {
      type: Number,
      default: 16,
      min: 2,
      max: 200
    },
    notes: {
      type: String,
      trim: true,
      default: ''
    },
    attendees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('TrainingSession', trainingSessionSchema);
