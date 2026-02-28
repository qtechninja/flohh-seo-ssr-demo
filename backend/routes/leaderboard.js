const express = require('express');
const router = express.Router();
const LeaderboardEntry = require('../models/LeaderboardEntry');

// GET /api/leaderboard - Ranked leaderboard
router.get('/', (req, res) => {
  try {
    const db = req.app.locals.db;
    const entries = LeaderboardEntry.getAll(db);
    res.json({ data: entries });
  } catch (err) {
    console.error('Error fetching leaderboard:', err);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// GET /api/leaderboard/:id - Single entry
router.get('/:id', (req, res) => {
  try {
    const db = req.app.locals.db;
    const entry = LeaderboardEntry.getById(db, parseInt(req.params.id));

    if (!entry) {
      return res.status(404).json({ error: 'Leaderboard entry not found' });
    }

    res.json({ data: entry });
  } catch (err) {
    console.error('Error fetching leaderboard entry:', err);
    res.status(500).json({ error: 'Failed to fetch leaderboard entry' });
  }
});

// POST /api/leaderboard - Create entry
router.post('/', (req, res) => {
  try {
    const db = req.app.locals.db;
    const { rank, artistId, totalPoints, weeklyChange } = req.body;

    if (!rank || !artistId || totalPoints === undefined) {
      return res.status(400).json({ error: 'Rank, artistId, and totalPoints are required' });
    }

    const entry = LeaderboardEntry.create(db, {
      rank,
      artistId,
      totalPoints,
      weeklyChange: weeklyChange || 0
    });

    res.status(201).json({ data: entry });
  } catch (err) {
    console.error('Error creating leaderboard entry:', err);
    res.status(500).json({ error: 'Failed to create leaderboard entry' });
  }
});

// PUT /api/leaderboard/:id - Update entry
router.put('/:id', (req, res) => {
  try {
    const db = req.app.locals.db;
    const id = parseInt(req.params.id);

    const existing = LeaderboardEntry.getById(db, id);
    if (!existing) {
      return res.status(404).json({ error: 'Leaderboard entry not found' });
    }

    const entry = LeaderboardEntry.update(db, id, req.body);
    res.json({ data: entry });
  } catch (err) {
    console.error('Error updating leaderboard entry:', err);
    res.status(500).json({ error: 'Failed to update leaderboard entry' });
  }
});

// DELETE /api/leaderboard/:id - Delete entry
router.delete('/:id', (req, res) => {
  try {
    const db = req.app.locals.db;
    const id = parseInt(req.params.id);

    const existing = LeaderboardEntry.getById(db, id);
    if (!existing) {
      return res.status(404).json({ error: 'Leaderboard entry not found' });
    }

    LeaderboardEntry.remove(db, id);
    res.json({ data: { message: 'Entry deleted successfully' } });
  } catch (err) {
    console.error('Error deleting leaderboard entry:', err);
    res.status(500).json({ error: 'Failed to delete leaderboard entry' });
  }
});

module.exports = router;
