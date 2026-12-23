const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    tag: {
      type: String,
      enum: ['Tournament', 'Cohort', 'Industry', 'Roster', 'Lab Update'],
      default: 'Cohort'
    },
    excerpt: { type: String, required: true, trim: true, maxlength: 400 },
    publishedAt: { type: Date, default: Date.now },
    authorName: { type: String, trim: true, default: 'EHPP Desk' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Announcement', announcementSchema);
