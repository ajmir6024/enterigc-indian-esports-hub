const mongoose = require('mongoose');

const stageSchema = new mongoose.Schema(
  {
    step: { type: Number, required: true },
    title: { type: String, required: true, trim: true },
    detail: { type: String, required: true, trim: true },
    duration: { type: String, trim: true, default: '' }
  },
  { _id: false }
);

const gameSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    shortName: {
      type: String,
      required: true,
      trim: true
    },
    publisher: {
      type: String,
      required: true,
      trim: true
    },
    platform: {
      type: String,
      enum: ['Mobile', 'PC', 'Mobile & PC'],
      required: true
    },
    genre: {
      type: String,
      required: true,
      trim: true
    },
    indiaPopularity: {
      type: Number,
      min: 1,
      max: 100,
      default: 85
    },
    featured: {
      type: Boolean,
      default: false
    },
    accentColor: {
      type: String,
      default: '#c8ff00'
    },
    tagline: {
      type: String,
      required: true,
      trim: true
    },
    launchLinks: {
      directWebUrl: { type: String, trim: true, default: '' },
      androidPlayStore: { type: String, trim: true, default: '' },
      iosAppStore: { type: String, trim: true, default: '' },
      pcLaunchUri: { type: String, trim: true, default: '' },
      officialEsportsPortal: { type: String, trim: true, default: '' }
    },
    majorTournaments: {
      type: [String],
      default: []
    },
    prizePoolNote: {
      type: String,
      trim: true,
      default: ''
    },
    teamSize: {
      type: String,
      trim: true,
      default: '4 Players + 1 Sub'
    },
    minAge: {
      type: String,
      trim: true,
      default: '16+ (official circuits)'
    },
    scrimEntry: {
      tierLadder: { type: [String], default: [] },
      howItWorks: { type: String, trim: true, default: '' },
      pointSystem: { type: String, trim: true, default: '' },
      platformsUsed: { type: [String], default: [] }
    },
    qualificationRoadmap: {
      type: [stageSchema],
      default: []
    },
    trainingRoutine: {
      dailyFocus: { type: [String], default: [] },
      recommendedHours: { type: String, trim: true, default: '3–4 hrs/day' },
      deviceTips: { type: String, trim: true, default: '' },
      proRoles: { type: [String], default: [] }
    },
    registrationGuide: {
      steps: { type: [String], default: [] },
      requiredDocs: { type: [String], default: [] }
    },
    earningPaths: {
      t3Monthly: { type: String, trim: true, default: '₹0 – ₹10k (prize splits)' },
      t2Monthly: { type: String, trim: true, default: '₹15k – ₹50k/mo' },
      t1Monthly: { type: String, trim: true, default: '₹1L – ₹6L+/mo + prizes' },
      creatorNote: { type: String, trim: true, default: '' }
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Game', gameSchema);
