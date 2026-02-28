function getAll(db) {
  return db.prepare(`
    SELECT id, name, slug, image, genre, streamCount, chartPosition, fantasyPoints, bio, createdAt
    FROM artists ORDER BY chartPosition ASC
  `).all();
}

function getBySlug(db, slug) {
  return db.prepare(`
    SELECT id, name, slug, image, genre, streamCount, chartPosition, fantasyPoints, bio, createdAt
    FROM artists WHERE slug = ?
  `).get(slug);
}

function getById(db, id) {
  return db.prepare(`
    SELECT id, name, slug, image, genre, streamCount, chartPosition, fantasyPoints, bio, createdAt
    FROM artists WHERE id = ?
  `).get(id);
}

function create(db, data) {
  const stmt = db.prepare(`
    INSERT INTO artists (name, slug, image, genre, streamCount, chartPosition, fantasyPoints, bio)
    VALUES (@name, @slug, @image, @genre, @streamCount, @chartPosition, @fantasyPoints, @bio)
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
  db.prepare(`UPDATE artists SET ${fields.join(', ')} WHERE id = @id`).run(values);
  return getById(db, id);
}

function remove(db, id) {
  return db.prepare('DELETE FROM artists WHERE id = ?').run(id);
}

function search(db, query) {
  const pattern = `%${query}%`;
  return db.prepare(`
    SELECT id, name, slug, image, genre, streamCount, chartPosition, fantasyPoints, bio, createdAt
    FROM artists WHERE name LIKE ? OR genre LIKE ? ORDER BY chartPosition ASC
  `).all(pattern, pattern);
}

module.exports = { getAll, getBySlug, getById, create, update, remove, search };
