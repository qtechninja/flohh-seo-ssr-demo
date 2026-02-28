const express = require('express');
const router = express.Router();
const Artist = require('../models/Artist');

// GET /sitemap.xml - Dynamic XML sitemap
router.get('/sitemap.xml', (req, res) => {
  try {
    const db = req.app.locals.db;
    const artists = Artist.getAll(db);
    const baseUrl = 'https://flohh.io';

    const staticPages = [
      { path: '/', priority: '1.0', changefreq: 'daily' },
      { path: '/how-to-play', priority: '0.8', changefreq: 'weekly' },
      { path: '/leaderboard', priority: '0.9', changefreq: 'daily' },
      { path: '/seo-audit', priority: '0.5', changefreq: 'weekly' }
    ];

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

    for (const page of staticPages) {
      xml += '  <url>\n';
      xml += `    <loc>${baseUrl}${page.path}</loc>\n`;
      xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
      xml += `    <priority>${page.priority}</priority>\n`;
      xml += '  </url>\n';
    }

    for (const artist of artists) {
      xml += '  <url>\n';
      xml += `    <loc>${baseUrl}/artists/${artist.slug}</loc>\n`;
      xml += `    <lastmod>${artist.createdAt.split('T')[0]}</lastmod>\n`;
      xml += '    <changefreq>weekly</changefreq>\n';
      xml += '    <priority>0.7</priority>\n';
      xml += '  </url>\n';
    }

    xml += '</urlset>';

    res.set('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    console.error('Error generating sitemap:', err);
    res.status(500).json({ error: 'Failed to generate sitemap' });
  }
});

// GET /robots.txt - Robots configuration
router.get('/robots.txt', (req, res) => {
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://flohh.io/sitemap.xml
`;

  res.set('Content-Type', 'text/plain');
  res.send(robotsTxt);
});

module.exports = router;
