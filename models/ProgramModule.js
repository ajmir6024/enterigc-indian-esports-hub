const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    durationMin: { type: Number, required: true, min: 5 },
    type: {
      type: String,
      enum: ['Video Lab', 'Live Drill', 'VOD Breakdown', 'Case Study', 'Assessment'],
      default: 'Video Lab'
    }
  },
  { _id: false }
);

const programModuleSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    track: {
      type: String,
      enum: ['Competitive Skills', 'Esports Industry', 'Performance Lab'],
      required: true
    },
    level: {
      type: String,
      enum: ['Foundation', 'Academy', 'Pro Track'],
      default: 'Foundation'
    },
    weeks: {
      type: Number,
      required: true,
      min: 1,
      max: 12
    },
    hours: {
      type: Number,
      required: true,
      min: 1
    },
    summary: {
      type: String,
      required: true,
      trim: true
    },
    outcomes: {
      type: [String],
      default: []
    },
    lessons: {
      type: [lessonSchema],
      default: []
    },
    leadCoach: {
      type: String,
      trim: true,
      default: 'EHPP Faculty'
    },
    gameFocus: {
      type: String,
      default: 'All Titles'
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ProgramModule', programModuleSchema);
