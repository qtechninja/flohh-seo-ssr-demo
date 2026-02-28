function createTables(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS artists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      image TEXT NOT NULL,
      genre TEXT NOT NULL,
      streamCount INTEGER NOT NULL DEFAULT 0,
      chartPosition INTEGER,
      fantasyPoints INTEGER NOT NULL DEFAULT 0,
      bio TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS leaderboard_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rank INTEGER NOT NULL,
      artistId INTEGER NOT NULL,
      totalPoints INTEGER NOT NULL DEFAULT 0,
      weeklyChange INTEGER NOT NULL DEFAULT 0,
      updatedAt TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (artistId) REFERENCES artists(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS page_seo (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      path TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      ogImage TEXT,
      schema_type TEXT NOT NULL,
      canonicalUrl TEXT NOT NULL
    );
  `);
}

module.exports = { createTables };
