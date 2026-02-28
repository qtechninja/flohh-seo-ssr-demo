require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(morgan('dev'));
app.use(express.json());

// Database setup
const Database = require('better-sqlite3');
const path = require('path');
const dbPath = path.join(__dirname, 'data.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
app.locals.db = db;

// Initialize schema and seed data
const { createTables } = require('./models/schema');
const { seedDatabase } = require('./models/seed');
createTables(db);
seedDatabase(db);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
const artistRoutes = require('./routes/artists');
const leaderboardRoutes = require('./routes/leaderboard');
const seoRoutes = require('./routes/seo');
const sitemapRoutes = require('./routes/sitemap');

app.use('/api/artists', artistRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/seo', seoRoutes);
app.use('/', sitemapRoutes);

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
