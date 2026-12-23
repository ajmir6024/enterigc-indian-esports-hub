const express = require('express');
const Game = require('../models/Game');

const router = express.Router();

// GET /api/games?platform=Mobile|PC|All&q=
router.get('/', async (req, res, next) => {
  try {
    const { platform, q, featured } = req.query;
    const filter = {};

    if (platform && platform !== 'All') {
      if (platform === 'Mobile') {
        filter.platform = { $in: ['Mobile', 'Mobile & PC'] };
      } else if (platform === 'PC') {
        filter.platform = { $in: ['PC', 'Mobile & PC'] };
      } else {
        filter.platform = platform;
      }
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    if (q && String(q).trim()) {
      const safe = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { name: new RegExp(safe, 'i') },
        { shortName: new RegExp(safe, 'i') },
        { genre: new RegExp(safe, 'i') },
        { publisher: new RegExp(safe, 'i') },
        { majorTournaments: new RegExp(safe, 'i') }
      ];
    }

    const games = await Game.find(filter).sort({ order: 1, indiaPopularity: -1 }).lean();
    res.json({ games });
  } catch (err) {
    next(err);
  }
});

// GET /api/games/:slug
router.get('/:slug', async (req, res, next) => {
  try {
    const slug = String(req.params.slug).toLowerCase().trim();
    const game = await Game.findOne({ slug }).lean();
    if (!game) {
      return res.status(404).json({ error: 'Game guide not found.' });
    }
    res.json({ game });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
