const mongoose = require('mongoose');

const gameTimeLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    gameSlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    gameName: {
      type: String,
      required: true,
      trim: true
    },
    activityType: {
      type: String,
      enum: ['Game Practice', 'Scrim Match', 'Tournament', 'Guide Study', 'Platform Session'],
      default: 'Game Practice'
    },
    durationSeconds: {
      type: Number,
      required: true,
      min: 10,
      max: 86400
    },
    startedAt: {
      type: Date,
      default: Date.now
    },
    endedAt: {
      type: Date,
      default: Date.now
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 250,
      default: ''
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('GameTimeLog', gameTimeLogSchema);
