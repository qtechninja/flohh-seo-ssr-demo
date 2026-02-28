function getAll(db) {
  return db.prepare(`
    SELECT le.id, le.rank, le.artistId, le.totalPoints, le.weeklyChange, le.updatedAt,
           a.name as artistName, a.slug as artistSlug, a.image as artistImage, a.genre as artistGenre,
           a.streamCount as artistStreamCount
    FROM leaderboard_entries le
    JOIN artists a ON le.artistId = a.id
    ORDER BY le.rank ASC
  `).all();
}

function getById(db, id) {
  return db.prepare(`
    SELECT le.id, le.rank, le.artistId, le.totalPoints, le.weeklyChange, le.updatedAt,
           a.name as artistName, a.slug as artistSlug, a.image as artistImage, a.genre as artistGenre
    FROM leaderboard_entries le
    JOIN artists a ON le.artistId = a.id
    WHERE le.id = ?
  `).get(id);
}

function getByArtistId(db, artistId) {
  return db.prepare(`
    SELECT id, rank, artistId, totalPoints, weeklyChange, updatedAt
    FROM leaderboard_entries WHERE artistId = ?
  `).get(artistId);
}

function create(db, data) {
  const stmt = db.prepare(`
    INSERT INTO leaderboard_entries (rank, artistId, totalPoints, weeklyChange)
    VALUES (@rank, @artistId, @totalPoints, @weeklyChange)
  `);
  const result = stmt.run(data);
  return getById(db, result.lastInsertRowid);
}

function update(db, id, data) {
  const fields = [];
  const values = {};
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined && key !== 'id') {
      fields.push(`${key} = @${key}`);
      values[key] = value;
    }
  }
  if (fields.length === 0) return getById(db, id);
  values.id = id;
  fields.push("updatedAt = datetime('now')");
  db.prepare(`UPDATE leaderboard_entries SET ${fields.join(', ')} WHERE id = @id`).run(values);
  return getById(db, id);
}

function remove(db, id) {
  return db.prepare('DELETE FROM leaderboard_entries WHERE id = ?').run(id);
}

module.exports = { getAll, getById, getByArtistId, create, update, remove };
