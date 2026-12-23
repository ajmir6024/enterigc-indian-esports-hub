require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');

const { connectDB } = require('./config/db');
const { seedDatabase } = require('./scripts/seedData');

const authRoutes = require('./routes/auth');
const moduleRoutes = require('./routes/modules');
const sessionRoutes = require('./routes/sessions');
const applicationRoutes = require('./routes/applications');
const progressRoutes = require('./routes/progress');
const statsRoutes = require('./routes/stats');
const announcementRoutes = require('./routes/announcements');
const gameRoutes = require('./routes/games');
const gameTimeRoutes = require('./routes/gametime');

const app = express();
const PORT = process.env.PORT || 4000;

// Security headers (allowing Google Fonts cleanly; zero inline scripts needed)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"]
      }
    }
  })
);

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Static frontend assets
app.use(express.static(path.join(__dirname, 'public')));

// API Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Esports High Performance Program API',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  });
});

// REST API Routes
app.use('/api/auth', authRoutes);
app.use('/api/modules', moduleRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/games', gameRoutes);
app.use('/api/gametime', gameTimeRoutes);

// Portal page alias
app.get('/portal', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'portal.html'));
});

// Unknown API route handler
app.use('/api/*', (req, res) => {
  res.status(404).json({ error: `API endpoint not found: ${req.originalUrl}` });
});

// SPA / fallback for HTML pages
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Server Error]', err.message);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: messages.join(' ') });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: 'A record with that unique value already exists.' });
  }

  return res.status(err.status || 500).json({
    error: err.message || 'An unexpected server error occurred.'
  });
});

async function start() {
  try {
    await connectDB();
    if (String(process.env.AUTO_SEED).toLowerCase() !== 'false') {
      await seedDatabase();
    }
    app.listen(PORT, () => {
      console.log(`\n  ⚡ EnterIGC — Enter The Indian Gaming Community running at http://localhost:${PORT}`);
      console.log(`  📊 Athlete & Game Time Portal at http://localhost:${PORT}/portal`);
      console.log(`  🩺 API health check at           http://localhost:${PORT}/api/health\n`);
    });
  } catch (err) {
    console.error('[Startup Failed] Could not start server:', err.message);
    console.error('Make sure MongoDB is running or update MONGODB_URI in your .env file.');
    process.exit(1);
  }
}

if (require.main === module) {
  start();
}

module.exports = { app, start };
