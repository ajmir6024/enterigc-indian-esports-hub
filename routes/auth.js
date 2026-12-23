const express = require('express');
const User = require('../models/User');
const Progress = require('../models/Progress');
const { protect, signToken } = require('../middleware/auth');

const router = express.Router();

const ALLOWED_GAMES = [
  'BGMI',
  'Free Fire MAX',
  'Clash of Clans',
  'Call of Duty: Mobile',
  'Mobile Legends',
  'Pokemon UNITE',
  'VALORANT',
  'Counter-Strike 2',
  'League of Legends',
  'Rocket League',
  'Dota 2',
  'EA Sports FC',
  'Cross-Title'
];

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, gamertag, primaryGame, rank, teamRole } = req.body;

    if (!name || !email || !password || !gamertag) {
      return res.status(400).json({ error: 'Name, email, password, and gamertag are required.' });
    }

    if (String(password).length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    // Public registration always creates a student account
    const user = await User.create({
      name: String(name).trim().slice(0, 80),
      email: normalizedEmail,
      password: String(password),
      role: 'student',
      gamertag: String(gamertag).trim().slice(0, 32),
      primaryGame: ALLOWED_GAMES.includes(primaryGame) ? primaryGame : 'VALORANT',
      rank: rank ? String(rank).trim().slice(0, 40) : 'Unranked',
      teamRole: teamRole ? String(teamRole).trim().slice(0, 40) : 'Flex'
    });

    await Progress.create({
      user: user._id,
      skills: { aim: 58, mechanics: 56, macro: 50, comms: 55, mental: 57, industryIQ: 48 },
      performanceScore: 54,
      streakDays: 1,
      weeklyHours: [1, 0, 1.5, 0, 2, 1, 0]
    });

    const token = signToken(user);
    return res.status(201).json({
      token,
      user: user.toSafeJSON()
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select('+password');
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await user.comparePassword(String(password));
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = signToken(user);
    return res.json({
      token,
      user: user.toSafeJSON()
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  return res.json({ user: req.user.toSafeJSON() });
});

module.exports = router;
