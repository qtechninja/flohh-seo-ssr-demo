function seedDatabase(db) {
  const artistCount = db.prepare('SELECT COUNT(*) as count FROM artists').get();
  if (artistCount.count > 0) return;

  const insertArtist = db.prepare(`
    INSERT INTO artists (name, slug, image, genre, streamCount, chartPosition, fantasyPoints, bio, createdAt)
    VALUES (@name, @slug, @image, @genre, @streamCount, @chartPosition, @fantasyPoints, @bio, @createdAt)
  `);

  const artists = [
    {
      name: 'Luna Vega',
      slug: 'luna-vega',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=800&fit=crop',
      genre: 'Indie Pop',
      streamCount: 84200000,
      chartPosition: 1,
      fantasyPoints: 2450,
      bio: 'Luna Vega burst onto the indie pop scene with her dreamy synths and introspective lyrics. Her debut album "Midnight Frequencies" topped charts in 12 countries and earned her three Grammy nominations.',
      createdAt: '2024-01-15T10:00:00Z'
    },
    {
      name: 'Marcus Chen',
      slug: 'marcus-chen',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop',
      genre: 'Hip Hop',
      streamCount: 156800000,
      chartPosition: 2,
      fantasyPoints: 2380,
      bio: 'Marcus Chen combines razor-sharp lyricism with genre-bending production. Known for his sold-out arena tours and socially conscious bars, he has redefined modern hip hop.',
      createdAt: '2024-02-01T10:00:00Z'
    },
    {
      name: 'Aisha Kamara',
      slug: 'aisha-kamara',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=800&fit=crop',
      genre: 'R&B',
      streamCount: 72500000,
      chartPosition: 3,
      fantasyPoints: 2210,
      bio: 'Aisha Kamara\'s soulful voice and masterful songwriting have earned her comparisons to legends. Her latest EP "Velvet Nights" showcases her ability to blend classic R&B with modern production.',
      createdAt: '2024-01-20T10:00:00Z'
    },
    {
      name: 'The Drift Collective',
      slug: 'the-drift-collective',
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=800&fit=crop',
      genre: 'Electronic',
      streamCount: 63400000,
      chartPosition: 4,
      fantasyPoints: 1980,
      bio: 'The Drift Collective is a four-piece electronic outfit known for their immersive live shows and atmospheric soundscapes. Their album "Signal Lost" was named Electronic Album of the Year.',
      createdAt: '2024-03-05T10:00:00Z'
    },
    {
      name: 'Jake Morrison',
      slug: 'jake-morrison',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop',
      genre: 'Country',
      streamCount: 45200000,
      chartPosition: 5,
      fantasyPoints: 1870,
      bio: 'Jake Morrison brings authentic storytelling to modern country music. His heartfelt ballads and upbeat anthems have resonated with fans across the globe, earning him CMA nominations three years running.',
      createdAt: '2024-02-14T10:00:00Z'
    },
    {
      name: 'Soleil',
      slug: 'soleil',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=800&fit=crop',
      genre: 'Pop',
      streamCount: 198000000,
      chartPosition: 6,
      fantasyPoints: 1750,
      bio: 'Soleil is a global pop phenomenon whose catchy melodies and electrifying performances have amassed billions of streams. Her "Sunrise World Tour" sold out stadiums across five continents.',
      createdAt: '2024-01-10T10:00:00Z'
    },
    {
      name: 'Raven Knight',
      slug: 'raven-knight',
      image: 'https://images.unsplash.com/photo-1534294668821-28a3054f4256?w=800&h=800&fit=crop',
      genre: 'Rock',
      streamCount: 52700000,
      chartPosition: 7,
      fantasyPoints: 1640,
      bio: 'Raven Knight delivers raw, powerful rock with a modern edge. Her guitar work and commanding stage presence have made her one of the most exciting live acts in rock music today.',
      createdAt: '2024-03-20T10:00:00Z'
    },
    {
      name: 'DJ Prism',
      slug: 'dj-prism',
      image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=800&h=800&fit=crop',
      genre: 'EDM',
      streamCount: 89600000,
      chartPosition: 8,
      fantasyPoints: 1520,
      bio: 'DJ Prism is a festival headliner known for high-energy sets that blend progressive house with melodic techno. His tracks are staples in clubs worldwide.',
      createdAt: '2024-02-28T10:00:00Z'
    },
    {
      name: 'Nina Reyes',
      slug: 'nina-reyes',
      image: 'https://images.unsplash.com/photo-1529518969858-8baa65152fc8?w=800&h=800&fit=crop',
      genre: 'Latin Pop',
      streamCount: 134500000,
      chartPosition: 9,
      fantasyPoints: 1480,
      bio: 'Nina Reyes seamlessly blends Latin rhythms with pop sensibilities. Singing in both Spanish and English, she has become a bridge between cultures and a voice for a new generation.',
      createdAt: '2024-01-25T10:00:00Z'
    },
    {
      name: 'Okafor Beats',
      slug: 'okafor-beats',
      image: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=800&h=800&fit=crop',
      genre: 'Afrobeats',
      streamCount: 76300000,
      chartPosition: 10,
      fantasyPoints: 1350,
      bio: 'Okafor Beats is at the forefront of the Afrobeats global explosion. His infectious rhythms and cross-cultural collaborations have put West African music on the world stage.',
      createdAt: '2024-03-10T10:00:00Z'
    },
    {
      name: 'Frost',
      slug: 'frost',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=800&fit=crop',
      genre: 'Trap',
      streamCount: 112000000,
      chartPosition: 11,
      fantasyPoints: 1280,
      bio: 'Frost rose from underground SoundCloud rapper to mainstream trap star. His dark, atmospheric beats and autotuned melodies have defined the sound of a generation.',
      createdAt: '2024-02-10T10:00:00Z'
    },
    {
      name: 'Harmony Blue',
      slug: 'harmony-blue',
      image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=800&h=800&fit=crop',
      genre: 'Jazz Fusion',
      streamCount: 28900000,
      chartPosition: 12,
      fantasyPoints: 1150,
      bio: 'Harmony Blue brings jazz into the 21st century with her innovative fusion of traditional jazz, neo-soul, and electronic elements. A conservatory graduate turned boundary-pusher.',
      createdAt: '2024-03-15T10:00:00Z'
    }
  ];

  const insertMany = db.transaction((items) => {
    for (const item of items) {
      insertArtist.run(item);
    }
  });

  insertMany(artists);

  // Seed leaderboard entries based on artists
  const allArtists = db.prepare('SELECT id, fantasyPoints FROM artists ORDER BY fantasyPoints DESC').all();
  const insertLeaderboard = db.prepare(`
    INSERT INTO leaderboard_entries (rank, artistId, totalPoints, weeklyChange, updatedAt)
    VALUES (@rank, @artistId, @totalPoints, @weeklyChange, @updatedAt)
  `);

  const leaderboardData = allArtists.map((a, i) => ({
    rank: i + 1,
    artistId: a.id,
    totalPoints: a.fantasyPoints,
    weeklyChange: Math.floor(Math.random() * 201) - 50,
    updatedAt: new Date().toISOString()
  }));

  const insertLeaderboardMany = db.transaction((items) => {
    for (const item of items) {
      insertLeaderboard.run(item);
    }
  });

  insertLeaderboardMany(leaderboardData);

  // Seed page SEO data
  const insertPageSEO = db.prepare(`
    INSERT INTO page_seo (path, title, description, ogImage, schema_type, canonicalUrl)
    VALUES (@path, @title, @description, @ogImage, @schema_type, @canonicalUrl)
  `);

  const seoPages = [
    {
      path: '/',
      title: 'FLOHH - Fantasy Music League | Stream, Compete, Win',
      description: 'Join FLOHH, the ultimate fantasy music league. Pick your favorite artists, earn points from real streaming data, and compete on the global leaderboard.',
      ogImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&h=630&fit=crop',
      schema_type: 'WebApplication',
      canonicalUrl: 'https://flohh.io/'
    },
    {
      path: '/how-to-play',
      title: 'How to Play FLOHH | Rules & Strategy Guide',
      description: 'Learn how to play FLOHH fantasy music league. Discover scoring rules, draft strategies, and tips to climb the leaderboard with your artist picks.',
      ogImage: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&h=630&fit=crop',
      schema_type: 'FAQPage',
      canonicalUrl: 'https://flohh.io/how-to-play'
    },
    {
      path: '/leaderboard',
      title: 'FLOHH Leaderboard | Top Fantasy Music Managers',
      description: 'See who\'s leading the FLOHH fantasy music league. Real-time rankings based on streaming performance, chart positions, and artist momentum.',
      ogImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&h=630&fit=crop',
      schema_type: 'ItemList',
      canonicalUrl: 'https://flohh.io/leaderboard'
    },
    {
      path: '/seo-audit',
      title: 'SEO Audit Dashboard | FLOHH Technical SEO Report',
      description: 'Real-time SEO validation dashboard showing meta tags, Open Graph, structured data, and Core Web Vitals scores across all FLOHH pages.',
      ogImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=630&fit=crop',
      schema_type: 'WebPage',
      canonicalUrl: 'https://flohh.io/seo-audit'
    }
  ];

  // Also add artist pages
  const allArtistsForSEO = db.prepare('SELECT name, slug, image, genre, bio FROM artists').all();
  for (const artist of allArtistsForSEO) {
    seoPages.push({
      path: `/artists/${artist.slug}`,
      title: `${artist.name} | ${artist.genre} Artist on FLOHH`,
      description: artist.bio.substring(0, 155) + '...',
      ogImage: artist.image.replace('w=800&h=800', 'w=1200&h=630'),
      schema_type: 'Person',
      canonicalUrl: `https://flohh.io/artists/${artist.slug}`
    });
  }

  const insertSEOMany = db.transaction((items) => {
    for (const item of items) {
      insertPageSEO.run(item);
    }
  });

  insertSEOMany(seoPages);

  console.log(`Seeded ${artists.length} artists, ${leaderboardData.length} leaderboard entries, ${seoPages.length} SEO pages`);
}

module.exports = { seedDatabase };
