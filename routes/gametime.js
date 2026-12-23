const express = require('express');
const GameTimeLog = require('../models/GameTimeLog');
const Progress = require('../models/Progress');
const { protect } = require('../middleware/auth');

const router = express.Router();

const ALLOWED_ACTIVITIES = [
  'Game Practice',
  'Scrim Match',
  'Tournament',
  'Guide Study',
  'Platform Session'
];

// POST /api/gametime/log — Save a tracked game or platform session to MongoDB
router.post('/log', protect, async (req, res, next) => {
  try {
    const { gameSlug, gameName, activityType, durationSeconds, startedAt, endedAt, notes } = req.body;

    if (!gameSlug || !gameName) {
      return res.status(400).json({ error: 'gameSlug and gameName are required.' });
    }

    const seconds = Math.floor(Number(durationSeconds));
    if (Number.isNaN(seconds) || seconds < 10) {
      return res.status(400).json({ error: 'Session must be at least 10 seconds to record.' });
    }
    const clampedSeconds = Math.min(86400, seconds);

    const log = await GameTimeLog.create({
      user: req.user._id,
      gameSlug: String(gameSlug).toLowerCase().trim().slice(0, 60),
      gameName: String(gameName).trim().slice(0, 80),
      activityType: ALLOWED_ACTIVITIES.includes(activityType) ? activityType : 'Game Practice',
      durationSeconds: clampedSeconds,
      startedAt: startedAt ? new Date(startedAt) : new Date(Date.now() - clampedSeconds * 1000),
      endedAt: endedAt ? new Date(endedAt) : new Date(),
      notes: notes ? String(notes).trim().slice(0, 250) : ''
    });

    // Also add hours to today's weeklyHours slot inside Progress
    const hoursAdded = clampedSeconds / 3600;
    const progress = await Progress.findOne({ user: req.user._id });
    if (progress) {
      const dayIdx = (new Date().getDay() + 6) % 7;
      if (!Array.isArray(progress.weeklyHours) || progress.weeklyHours.length !== 7) {
        progress.weeklyHours = [0, 0, 0, 0, 0, 0, 0];
      }
      progress.weeklyHours[dayIdx] = Math.round((progress.weeklyHours[dayIdx] + hoursAdded) * 100) / 100;
      progress.markModified('weeklyHours');
      progress.lastActiveAt = new Date();
      await progress.save();
    }

    res.status(201).json({
      message: `Saved ${Math.round(clampedSeconds / 60 * 10) / 10} min for ${log.gameName}.`,
      log
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/gametime/me — Aggregated per-game time + recent logs
router.get('/me', protect, async (req, res, next) => {
  try {
    const userId = req.user._id;
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [byGame, recentLogs, weeklyAgg, totalAgg] = await Promise.all([
      GameTimeLog.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: '$gameSlug',
            gameName: { $first: '$gameName' },
            totalSeconds: { $sum: '$durationSeconds' },
            sessionCount: { $sum: 1 },
            lastPlayedAt: { $max: '$endedAt' }
          }
        },
        { $sort: { totalSeconds: -1 } }
      ]),
      GameTimeLog.find({ user: userId }).sort({ endedAt: -1 }).limit(25).lean(),
      GameTimeLog.aggregate([
        { $match: { user: userId, endedAt: { $gte: weekAgo } } },
        { $group: { _id: null, totalSeconds: { $sum: '$durationSeconds' } } }
      ]),
      GameTimeLog.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: '$activityType',
            totalSeconds: { $sum: '$durationSeconds' }
          }
        }
      ])
    ]);

    const totalSecondsAll = byGame.reduce((sum, g) => sum + g.totalSeconds, 0);
    const weeklySeconds = weeklyAgg[0] ? weeklyAgg[0].totalSeconds : 0;

    res.json({
      summary: {
        totalSeconds: totalSecondsAll,
        totalHours: Math.round((totalSecondsAll / 3600) * 100) / 100,
        weeklySeconds,
        weeklyHours: Math.round((weeklySeconds / 3600) * 100) / 100,
        totalSessions: byGame.reduce((sum, g) => sum + g.sessionCount, 0),
        byGame: byGame.map((g) => ({
          gameSlug: g._id,
          gameName: g.gameName,
          totalSeconds: g.totalSeconds,
          totalMinutes: Math.round(g.totalSeconds / 60),
          totalHours: Math.round((g.totalSeconds / 3600) * 100) / 100,
          sessionCount: g.sessionCount,
          lastPlayedAt: g.lastPlayedAt
        })),
        byActivity: totalAgg.map((a) => ({
          activityType: a._id,
          totalSeconds: a.totalSeconds,
          totalMinutes: Math.round(a.totalSeconds / 60)
        }))
      },
      logs: recentLogs
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/gametime/community — Public community playtime totals
router.get('/community', async (req, res, next) => {
  try {
    const agg = await GameTimeLog.aggregate([
      {
        $group: {
          _id: '$gameSlug',
          gameName: { $first: '$gameName' },
          totalSeconds: { $sum: '$durationSeconds' },
          sessions: { $sum: 1 }
        }
      },
      { $sort: { totalSeconds: -1 } },
      { $limit: 8 }
    ]);

    const totalSeconds = agg.reduce((sum, g) => sum + g.totalSeconds, 0);
    res.json({
      totalCommunityHours: Math.round((totalSeconds / 3600) * 10) / 10,
      topGames: agg.map((g) => ({
        gameSlug: g._id,
        gameName: g.gameName,
        totalHours: Math.round((g.totalSeconds / 3600) * 10) / 10,
        sessions: g.sessions
      }))
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
