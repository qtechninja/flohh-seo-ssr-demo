function getAll(db) {
  return db.prepare('SELECT * FROM page_seo ORDER BY path ASC').all();
}

function getByPath(db, path) {
  return db.prepare('SELECT * FROM page_seo WHERE path = ?').get(path);
}

function getById(db, id) {
  return db.prepare('SELECT * FROM page_seo WHERE id = ?').get(id);
}

function create(db, data) {
  const stmt = db.prepare(`
    INSERT INTO page_seo (path, title, description, ogImage, schema_type, canonicalUrl)
    VALUES (@path, @title, @description, @ogImage, @schema_type, @canonicalUrl)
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
  db.prepare(`UPDATE page_seo SET ${fields.join(', ')} WHERE id = @id`).run(values);
  return getById(db, id);
}

function remove(db, id) {
  return db.prepare('DELETE FROM page_seo WHERE id = ?').run(id);
}

module.exports = { getAll, getByPath, getById, create, update, remove };
