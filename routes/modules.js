const express = require('express');
const mongoose = require('mongoose');
const ProgramModule = require('../models/ProgramModule');
const { protect, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/modules?track=&level=&q=
router.get('/', async (req, res, next) => {
  try {
    const { track, level, q } = req.query;
    const filter = {};

    if (track && track !== 'All') {
      filter.track = track;
    }
    if (level && level !== 'All') {
      filter.level = level;
    }
    if (q && String(q).trim()) {
      const safe = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { title: new RegExp(safe, 'i') },
        { summary: new RegExp(safe, 'i') },
        { code: new RegExp(safe, 'i') }
      ];
    }

    const modules = await ProgramModule.find(filter).sort({ order: 1, code: 1 }).lean();
    res.json({ modules });
  } catch (err) {
    next(err);
  }
});

// GET /api/modules/:id
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid module ID.' });
    }
    const mod = await ProgramModule.findById(req.params.id).lean();
    if (!mod) {
      return res.status(404).json({ error: 'Program module not found.' });
    }
    res.json({ module: mod });
  } catch (err) {
    next(err);
  }
});

// POST /api/modules (coach/admin)
router.post('/', protect, requireRole('coach', 'admin'), async (req, res, next) => {
  try {
    const { code, title, track, level, weeks, hours, summary, outcomes, lessons, leadCoach, gameFocus } = req.body;
    const mod = await ProgramModule.create({
      code,
      title,
      track,
      level,
      weeks: Number(weeks),
      hours: Number(hours),
      summary,
      outcomes: Array.isArray(outcomes) ? outcomes : [],
      lessons: Array.isArray(lessons) ? lessons : [],
      leadCoach: leadCoach || req.user.name,
      gameFocus: gameFocus || 'All Titles'
    });
    res.status(201).json({ module: mod });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/modules/:id (coach/admin)
router.delete('/:id', protect, requireRole('coach', 'admin'), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid module ID.' });
    }
    const deleted = await ProgramModule.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Module not found.' });
    }
    res.json({ message: 'Module deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
