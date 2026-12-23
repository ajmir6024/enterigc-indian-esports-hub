const express = require('express');
const mongoose = require('mongoose');
const Progress = require('../models/Progress');
const ProgramModule = require('../models/ProgramModule');
const { protect } = require('../middleware/auth');

const router = express.Router();

const CATEGORY_TO_SKILL = {
  Aim: 'aim',
  Mechanics: 'mechanics',
  Macro: 'macro',
  Comms: 'comms',
  Mental: 'mental',
  Industry: 'industryIQ'
};

async function getOrCreateProgress(userId) {
  let progress = await Progress.findOne({ user: userId });
  if (!progress) {
    progress = await Progress.create({
      user: userId,
      skills: { aim: 58, mechanics: 56, macro: 50, comms: 55, mental: 57, industryIQ: 48 },
      weeklyHours: [0, 0, 0, 0, 0, 0, 0]
    });
    progress.recalculateScore();
    await progress.save();
  }
  return progress;
}

// GET /api/progress/me
router.get('/me', protect, async (req, res, next) => {
  try {
    const progress = await getOrCreateProgress(req.user._id);
    const totalModules = await ProgramModule.countDocuments();

    const completedIds = progress.completedModules.map((id) => id.toString());
    const completionPct = totalModules > 0 ? Math.round((completedIds.length / totalModules) * 100) : 0;

    res.json({
      progress: {
        skills: progress.skills,
        performanceScore: progress.performanceScore,
        streakDays: progress.streakDays,
        weeklyHours: progress.weeklyHours,
        completedModules: completedIds,
        totalModules,
        completionPct,
        drillLogs: [...progress.drillLogs].sort((a, b) => new Date(b.loggedAt) - new Date(a.loggedAt)).slice(0, 20),
        lastActiveAt: progress.lastActiveAt
      }
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/progress/me/module (toggle module completion)
router.patch('/me/module', protect, async (req, res, next) => {
  try {
    const { moduleId } = req.body;
    if (!moduleId || !mongoose.isValidObjectId(moduleId)) {
      return res.status(400).json({ error: 'Valid moduleId is required.' });
    }

    const mod = await ProgramModule.findById(moduleId);
    if (!mod) {
      return res.status(404).json({ error: 'Program module not found.' });
    }

    const progress = await getOrCreateProgress(req.user._id);
    const targetId = mod._id.toString();
    const exists = progress.completedModules.some((id) => id.toString() === targetId);

    if (exists) {
      progress.completedModules = progress.completedModules.filter((id) => id.toString() !== targetId);
    } else {
      progress.completedModules.push(mod._id);
      // Small skill boost for finishing a module
      if (mod.track === 'Esports Industry') {
        progress.skills.industryIQ = Math.min(100, progress.skills.industryIQ + 3);
      } else if (mod.track === 'Performance Lab') {
        progress.skills.mental = Math.min(100, progress.skills.mental + 2);
        progress.skills.comms = Math.min(100, progress.skills.comms + 1);
      } else {
        progress.skills.macro = Math.min(100, progress.skills.macro + 2);
        progress.skills.mechanics = Math.min(100, progress.skills.mechanics + 1);
      }
    }

    progress.recalculateScore();
    progress.lastActiveAt = new Date();
    await progress.save();

    const totalModules = await ProgramModule.countDocuments();
    const completedModules = progress.completedModules.map((id) => id.toString());

    res.json({
      completed: !exists,
      completedModules,
      completionPct: totalModules > 0 ? Math.round((completedModules.length / totalModules) * 100) : 0,
      skills: progress.skills,
      performanceScore: progress.performanceScore
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/progress/log-drill
router.post('/log-drill', protect, async (req, res, next) => {
  try {
    const { title, category, minutes, score, notes } = req.body;
    if (!title || !category || !minutes) {
      return res.status(400).json({ error: 'Drill title, category, and minutes are required.' });
    }
    const skillKey = CATEGORY_TO_SKILL[category];
    if (!skillKey) {
      return res.status(400).json({ error: 'Invalid drill category.' });
    }

    const mins = Math.min(360, Math.max(5, Number(minutes)));
    const drillScore = Math.min(100, Math.max(0, Number(score) || 78));

    const progress = await getOrCreateProgress(req.user._id);
    progress.drillLogs.push({
      title: String(title).trim().slice(0, 80),
      category,
      minutes: mins,
      score: drillScore,
      notes: notes ? String(notes).trim().slice(0, 300) : '',
      loggedAt: new Date()
    });

    // Update skill gradually based on drill intensity and score
    const boost = Math.max(1, Math.round((drillScore / 100) * 2));
    progress.skills[skillKey] = Math.min(100, progress.skills[skillKey] + boost);

    // Add hours to today's weekday slot (0 = Mon .. 6 = Sun)
    const dayIdx = (new Date().getDay() + 6) % 7;
    if (!Array.isArray(progress.weeklyHours) || progress.weeklyHours.length !== 7) {
      progress.weeklyHours = [0, 0, 0, 0, 0, 0, 0];
    }
    progress.weeklyHours[dayIdx] = Math.round((progress.weeklyHours[dayIdx] + mins / 60) * 10) / 10;
    progress.markModified('weeklyHours');

    progress.recalculateScore();
    progress.lastActiveAt = new Date();
    await progress.save();

    res.status(201).json({
      message: 'Drill logged and skill telemetry updated.',
      skills: progress.skills,
      performanceScore: progress.performanceScore,
      weeklyHours: progress.weeklyHours,
      drillLogs: [...progress.drillLogs].sort((a, b) => new Date(b.loggedAt) - new Date(a.loggedAt)).slice(0, 20)
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
