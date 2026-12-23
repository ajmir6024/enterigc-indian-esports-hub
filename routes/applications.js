const express = require('express');
const mongoose = require('mongoose');
const Application = require('../models/Application');
const { protect, requireRole } = require('../middleware/auth');

const router = express.Router();

// POST /api/applications (public submission)
router.post('/', async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      gamertag,
      age,
      primaryGame,
      currentRank,
      trackInterest,
      weeklyHours,
      vodLink,
      goals
    } = req.body;

    if (!fullName || !email || !gamertag || !age || !primaryGame || !currentRank || !trackInterest || !goals) {
      return res.status(400).json({ error: 'Please complete all required application fields.' });
    }

    const numericAge = Number(age);
    if (Number.isNaN(numericAge) || numericAge < 13 || numericAge > 45) {
      return res.status(400).json({ error: 'Applicant age must be between 13 and 45.' });
    }

    const application = await Application.create({
      fullName: String(fullName).trim(),
      email: String(email).toLowerCase().trim(),
      gamertag: String(gamertag).trim(),
      age: numericAge,
      primaryGame,
      currentRank: String(currentRank).trim(),
      trackInterest,
      weeklyHours: Math.min(60, Math.max(2, Number(weeklyHours) || 15)),
      vodLink: vodLink ? String(vodLink).trim() : '',
      goals: String(goals).trim()
    });

    res.status(201).json({
      message: 'Application submitted successfully. Our coaching staff will review your profile within 48 hours.',
      application: {
        id: application._id,
        gamertag: application.gamertag,
        trackInterest: application.trackInterest,
        status: application.status,
        createdAt: application.createdAt
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/applications (coach/admin)
router.get('/', protect, requireRole('coach', 'admin'), async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status && status !== 'All' ? { status } : {};
    const applications = await Application.find(filter)
      .sort({ createdAt: -1 })
      .lean();
    res.json({ applications });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/applications/:id (coach/admin)
router.patch('/:id', protect, requireRole('coach', 'admin'), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid application ID.' });
    }
    const { status, reviewerNotes } = req.body;
    const allowedStatuses = ['pending', 'reviewing', 'accepted', 'waitlisted'];
    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value.' });
    }

    const update = { reviewedBy: req.user._id };
    if (status) update.status = status;
    if (typeof reviewerNotes === 'string') update.reviewerNotes = reviewerNotes.trim().slice(0, 600);

    const updated = await Application.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true
    });
    if (!updated) {
      return res.status(404).json({ error: 'Application not found.' });
    }

    res.json({ application: updated });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
