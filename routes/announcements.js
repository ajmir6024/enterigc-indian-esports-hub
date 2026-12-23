const express = require('express');
const Announcement = require('../models/Announcement');
const { protect, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/announcements
router.get('/', async (req, res, next) => {
  try {
    const announcements = await Announcement.find()
      .sort({ publishedAt: -1 })
      .limit(10)
      .lean();
    res.json({ announcements });
  } catch (err) {
    next(err);
  }
});

// POST /api/announcements (coach/admin)
router.post('/', protect, requireRole('coach', 'admin'), async (req, res, next) => {
  try {
    const { title, tag, excerpt } = req.body;
    if (!title || !excerpt) {
      return res.status(400).json({ error: 'Title and excerpt are required.' });
    }
    const item = await Announcement.create({
      title: String(title).trim(),
      tag: tag || 'Cohort',
      excerpt: String(excerpt).trim(),
      authorName: req.user.name,
      publishedAt: new Date()
    });
    res.status(201).json({ announcement: item });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
