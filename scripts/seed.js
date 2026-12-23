require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const { seedDatabase } = require('./seedData');

async function run() {
  try {
    await connectDB();
    const forceReset = process.argv.includes('--reset');
    await seedDatabase({ forceReset });
    await mongoose.connection.close();
    console.log('[Seed] Done.');
    process.exit(0);
  } catch (err) {
    console.error('[Seed] Failed:', err.message);
    process.exit(1);
  }
}

run();
