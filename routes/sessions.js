const express = require('express');
const mongoose = require('mongoose');
const TrainingSession = require('../models/TrainingSession');
const { protect, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/sessions?category=&game=&upcoming=true
router.get('/', async (req, res, next) => {
  try {
    const { category, game, upcoming } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (game && game !== 'All') filter.game = game;
    if (upcoming === 'true') {
      filter.scheduledAt = { $gte: new Date(Date.now() - 2 * 60 * 60 * 1000) };
    }

    const sessions = await TrainingSession.find(filter)
      .sort({ scheduledAt: 1 })
      .lean();

    const formatted = sessions.map((s) => ({
      ...s,
      attendeeCount: (s.attendees || []).length,
      attendeeIds: (s.attendees || []).map((id) => id.toString())
    }));

    res.json({ sessions: formatted });
  } catch (err) {
    next(err);
  }
});

// POST /api/sessions/:id/rsvp (toggle RSVP)
router.post('/:id/rsvp', protect, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid session ID.' });
    }
    const session = await TrainingSession.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ error: 'Training session not found.' });
    }

    const userId = req.user._id.toString();
    const alreadyIn = session.attendees.some((id) => id.toString() === userId);

    if (alreadyIn) {
      session.attendees = session.attendees.filter((id) => id.toString() !== userId);
    } else {
      if (session.attendees.length >= session.capacity) {
        return res.status(409).json({ error: 'This session is currently at full capacity.' });
      }
      session.attendees.push(req.user._id);
    }

    await session.save();
    res.json({
      joined: !alreadyIn,
      attendeeCount: session.attendees.length,
      capacity: session.capacity,
      sessionId: session._id
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/sessions (coach/admin)
router.post('/', protect, requireRole('coach', 'admin'), async (req, res, next) => {
  try {
    const { title, category, game, coachName, scheduledAt, durationMin, serverRegion, format, capacity, notes } = req.body;
    if (!title || !category || !scheduledAt) {
      return res.status(400).json({ error: 'Title, category, and scheduled date/time are required.' });
    }

    const session = await TrainingSession.create({
      title: String(title).trim(),
      category,
      game: game || 'Cross-Title',
      coachName: coachName || req.user.name,
      scheduledAt: new Date(scheduledAt),
      durationMin: Number(durationMin) || 90,
      serverRegion: serverRegion || 'Main Arena / Discord',
      format: format || 'Online',
      capacity: Number(capacity) || 16,
      notes: notes || '',
      createdBy: req.user._id
    });

    res.status(201).json({
      session: {
        ...session.toObject(),
        attendeeCount: 0,
        attendeeIds: []
      }
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/sessions/:id (coach/admin)
router.delete('/:id', protect, requireRole('coach', 'admin'), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid session ID.' });
    }
    const deleted = await TrainingSession.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Session not found.' });
    }
    res.json({ message: 'Session removed.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
