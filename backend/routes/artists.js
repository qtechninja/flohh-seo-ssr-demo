const express = require('express');
const router = express.Router();
const Artist = require('../models/Artist');

// GET /api/artists - List all artists
router.get('/', (req, res) => {
  try {
    const db = req.app.locals.db;
    const { search, genre } = req.query;

    let artists;
    if (search) {
      artists = Artist.search(db, search);
    } else {
      artists = Artist.getAll(db);
    }

    if (genre) {
      artists = artists.filter(a => a.genre.toLowerCase() === genre.toLowerCase());
    }

    res.json({ data: artists });
  } catch (err) {
    console.error('Error fetching artists:', err);
    res.status(500).json({ error: 'Failed to fetch artists' });
  }
});

// GET /api/artists/:slug - Single artist by slug
router.get('/:slug', (req, res) => {
  try {
    const db = req.app.locals.db;
    const artist = Artist.getBySlug(db, req.params.slug);

    if (!artist) {
      return res.status(404).json({ error: 'Artist not found' });
    }

    // Generate chart data (simulated monthly streams)
    const chartData = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const baseStreams = Math.floor(artist.streamCount / 12);
    for (let i = 0; i < 12; i++) {
      const variation = 0.6 + Math.random() * 0.8;
      chartData.push({
        month: months[i],
        streams: Math.floor(baseStreams * variation)
      });
    }

    res.json({ data: { ...artist, chartData } });
  } catch (err) {
    console.error('Error fetching artist:', err);
    res.status(500).json({ error: 'Failed to fetch artist' });
  }
});

// POST /api/artists - Create artist
router.post('/', (req, res) => {
  try {
    const db = req.app.locals.db;
    const { name, slug, image, genre, streamCount, chartPosition, fantasyPoints, bio } = req.body;

    if (!name || !slug || !genre) {
      return res.status(400).json({ error: 'Name, slug, and genre are required' });
    }

    const existing = Artist.getBySlug(db, slug);
    if (existing) {
      return res.status(400).json({ error: 'An artist with this slug already exists' });
    }

    const artist = Artist.create(db, {
      name,
      slug,
      image: image || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop',
      genre,
      streamCount: streamCount || 0,
      chartPosition: chartPosition || null,
      fantasyPoints: fantasyPoints || 0,
      bio: bio || ''
    });

    res.status(201).json({ data: artist });
  } catch (err) {
    console.error('Error creating artist:', err);
    res.status(500).json({ error: 'Failed to create artist' });
  }
});

// PUT /api/artists/:id - Update artist
router.put('/:id', (req, res) => {
  try {
    const db = req.app.locals.db;
    const id = parseInt(req.params.id);

    const existing = Artist.getById(db, id);
    if (!existing) {
      return res.status(404).json({ error: 'Artist not found' });
    }

    const artist = Artist.update(db, id, req.body);
    res.json({ data: artist });
  } catch (err) {
    console.error('Error updating artist:', err);
    res.status(500).json({ error: 'Failed to update artist' });
  }
});

// DELETE /api/artists/:id - Delete artist
router.delete('/:id', (req, res) => {
  try {
    const db = req.app.locals.db;
    const id = parseInt(req.params.id);

    const existing = Artist.getById(db, id);
    if (!existing) {
      return res.status(404).json({ error: 'Artist not found' });
    }

    Artist.remove(db, id);
    res.json({ data: { message: 'Artist deleted successfully' } });
  } catch (err) {
    console.error('Error deleting artist:', err);
    res.status(500).json({ error: 'Failed to delete artist' });
  }
});

module.exports = router;
