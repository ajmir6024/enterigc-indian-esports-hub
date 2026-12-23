const mongoose = require('mongoose');

const drillLogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 80 },
    category: {
      type: String,
      enum: ['Aim', 'Mechanics', 'Macro', 'Comms', 'Mental', 'Industry'],
      required: true
    },
    minutes: { type: Number, required: true, min: 5, max: 360 },
    score: { type: Number, min: 0, max: 100, default: 75 },
    notes: { type: String, trim: true, maxlength: 300, default: '' },
    loggedAt: { type: Date, default: Date.now }
  },
  { _id: true }
);

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    completedModules: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ProgramModule'
      }
    ],
    skills: {
      aim: { type: Number, min: 0, max: 100, default: 58 },
      mechanics: { type: Number, min: 0, max: 100, default: 55 },
      macro: { type: Number, min: 0, max: 100, default: 50 },
      comms: { type: Number, min: 0, max: 100, default: 54 },
      mental: { type: Number, min: 0, max: 100, default: 56 },
      industryIQ: { type: Number, min: 0, max: 100, default: 48 }
    },
    performanceScore: {
      type: Number,
      default: 53.5
    },
    streakDays: {
      type: Number,
      default: 1
    },
    weeklyHours: {
      type: [Number],
      default: [0, 0, 0, 0, 0, 0, 0] // Mon-Sun
    },
    drillLogs: {
      type: [drillLogSchema],
      default: []
    },
    lastActiveAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

progressSchema.methods.recalculateScore = function recalculateScore() {
  const s = this.skills;
  const avg = (s.aim + s.mechanics + s.macro + s.comms + s.mental + s.industryIQ) / 6;
  this.performanceScore = Math.round(avg * 10) / 10;
  return this.performanceScore;
};

module.exports = mongoose.model('Progress', progressSchema);
