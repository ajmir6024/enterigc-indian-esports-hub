const express = require('express');
const User = require('../models/User');
const ProgramModule = require('../models/ProgramModule');
const TrainingSession = require('../models/TrainingSession');
const Progress = require('../models/Progress');

const router = express.Router();

// GET /api/stats/overview
router.get('/overview', async (req, res, next) => {
  try {
    const [studentCount, coachCount, moduleCount, sessionCount] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: { $in: ['coach', 'admin'] }, featuredCoach: true }),
      ProgramModule.countDocuments(),
      TrainingSession.countDocuments({ scheduledAt: { $gte: new Date(Date.now() - 2 * 60 * 60 * 1000) } })
    ]);

    const tracks = await ProgramModule.aggregate([
      { $group: { _id: '$track', count: { $sum: 1 }, totalHours: { $sum: '$hours' } } }
    ]);

    const totalHours = tracks.reduce((sum, t) => sum + t.totalHours, 0);

    res.json({
      overview: {
        activeAthletes: 120 + studentCount,
        registeredStudents: studentCount,
        coaches: coachCount,
        modules: moduleCount,
        upcomingSessions: sessionCount,
        totalCurriculumHours: totalHours,
        tracks
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/stats/leaderboard
router.get('/leaderboard', async (req, res, next) => {
  try {
    const records = await Progress.find()
      .populate('user', 'name gamertag primaryGame rank teamRole role')
      .sort({ performanceScore: -1 })
      .limit(10)
      .lean();

    const leaderboard = records
      .filter((r) => r.user && r.user.role === 'student')
      .map((r, idx) => ({
        rank: idx + 1,
        gamertag: r.user.gamertag,
        name: r.user.name,
        primaryGame: r.user.primaryGame,
        gameRank: r.user.rank,
        teamRole: r.user.teamRole,
        performanceScore: r.performanceScore,
        streakDays: r.streakDays,
        completedCount: (r.completedModules || []).length
      }));

    res.json({ leaderboard });
  } catch (err) {
    next(err);
  }
});

// GET /api/stats/coaches
router.get('/coaches', async (req, res, next) => {
  try {
    const coaches = await User.find({ role: { $in: ['coach', 'admin'] }, featuredCoach: true })
      .select('name gamertag primaryGame specialty bio credentials teamRole')
      .sort({ createdAt: 1 })
      .lean();

    res.json({ coaches });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
