const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const db = new Database('database/fashione_catalogue.db');
db.pragma('foreign_keys = ON');

app.use(express.json({ limit: '10kb' }));

app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' data:; frame-ancestors 'none'");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  next();
});

app.use(express.static('public'));

const GENDERS = ['Summer', 'Autumn', 'Winter', 'Spring', 'All'];

const SORTS = {
  name: 'items.item_name ASC',
  price: 'items.price ASC',
  priceDesc: 'items.price DESC',
  newest: 'items.item_id DESC'
};

const ITEM_SQL = `
  SELECT items.item_id, items.item_name, brands.brand_name, categories.category_name,
         items.colour, items.gender, items.price, items.image_file, items.alt_text,
         (SELECT group_concat(tags.tag_name, ', ')
            FROM item_tags JOIN tags ON item_tags.tag_id = tags.tag_id
           WHERE item_tags.item_id = items.item_id) AS tags
  FROM items
  JOIN brands ON items.brand_id = brands.brand_id
  JOIN categories ON items.category_id = categories.category_id`;

app.get('/api/items', (req, res) => {
  const { q, category, brand, colour, gender, tag, maxPrice, sort } = req.query;
  const conditions = [];
  const values = [];

  if (q) {
    conditions.push('items.item_name LIKE ?');
    values.push('%' + String(q).slice(0, 50) + '%');
  }
  if (category) {
    conditions.push('categories.category_name = ?');
    values.push(String(category));
  }
  if (brand) {
    conditions.push('brands.brand_name = ?');
    values.push(String(brand));
  }
  if (colour) {
    conditions.push('items.colour = ?');
    values.push(String(colour));
  }
  if (gender) {
    if (!GENDERS.includes(gender)) {
      return res.status(400).json({ error: 'Gender is not valid' });
    }
    conditions.push('items.gender = ?');
    values.push(gender);
  }
  if (tag) {
    conditions.push(`items.item_id IN (
      SELECT item_tags.item_id FROM item_tags
      JOIN tags ON item_tags.tag_id = tags.tag_id
      WHERE tags.tag_name = ?)`);
    values.push(String(tag));
  }
  if (maxPrice) {
    const max = Number(maxPrice);
    if (isNaN(max) || max < 0) {
      return res.status(400).json({ error: 'Maximum price must be a number, 0 or more' });
    }
    conditions.push('items.price <= ?');
    values.push(max);
  }

  const orderBy = Object.hasOwn(SORTS, sort) ? SORTS[sort] : SORTS.name;
  let sql = ITEM_SQL;
  if (conditions.length > 0) {
    sql += ' WHERE ' + conditions.join(' AND ');
  }
  sql += ' ORDER BY ' + orderBy;

  try {
    res.json(db.prepare(sql).all(...values));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong on the server' });
  }
});

app.get('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Invalid item' });
  }
  try {
    const item = db.prepare(ITEM_SQL + ' WHERE items.item_id = ?').get(id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json(item);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong on the server' });
  }
});

app.get('/api/categories', (req, res) => {
  res.json(db.prepare('SELECT category_id, category_name FROM categories ORDER BY category_name').all());
});

app.get('/api/brands', (req, res) => {
  res.json(db.prepare('SELECT brand_id, brand_name FROM brands ORDER BY brand_name').all());
});

app.get('/api/tags', (req, res) => {
  res.json(db.prepare('SELECT tag_id, tag_name FROM tags ORDER BY tag_name').all());
});

app.get('/api/colours', (req, res) => {
  res.json(db.prepare('SELECT DISTINCT colour FROM items ORDER BY colour').all());
});

app.get('/api/stats', (req, res) => {
  const rows = db.prepare(`
    SELECT brands.brand_name, COUNT(*) AS total_items, ROUND(AVG(items.price), 2) AS average_price
    FROM items
    JOIN brands ON items.brand_id = brands.brand_id
    GROUP BY brands.brand_name
    ORDER BY total_items DESC`).all();
  res.json(rows);
});

app.post('/api/items', (req, res) => {
  const { item_name, brand_id, category_id, colour, gender, price, alt_text, image_file, tag_ids } = req.body;
  const problems = [];

  if (typeof item_name !== 'string' || item_name.trim().length < 2 || item_name.length > 80) {
    problems.push('Name must be 2 to 80 characters');
  }
  if (!Number.isInteger(brand_id)) problems.push('Please choose a brand');
  if (!Number.isInteger(category_id)) problems.push('Please choose a category');
  if (typeof colour !== 'string' || colour.trim().length < 2 || colour.length > 20) {
    problems.push('Colour must be 2 to 20 characters');
  }
  if (!GENDERS.includes(gender)) problems.push('Please choose a gender');
  if (typeof price !== 'number' || isNaN(price) || price < 0 || price > 99999) {
    problems.push('Price must be a number between 0 and 99999');
  }
  if (typeof alt_text !== 'string' || alt_text.trim().length < 5 || alt_text.length > 150) {
    problems.push('Description must be 5 to 150 characters');
  }

  const photo = image_file === undefined || image_file === '' ? null : String(image_file);
  if (photo !== null && !/^[a-z0-9_-]{1,60}\.(jpg|jpeg|png|webp)$/i.test(photo)) {
    problems.push('Photo file name must look like coat.jpg');
  }

  const tags = Array.isArray(tag_ids) ? tag_ids : [];
  if (tags.length > 10 || !tags.every(Number.isInteger)) {
    problems.push('Tags are not valid');
  }

  if (problems.length > 0) {
    return res.status(400).json({ errors: problems });
  }

  const saveItem = db.transaction(() => {
    const result = db.prepare(`
      INSERT INTO items (item_name, brand_id, category_id, colour, gendernp, price, image_file, alt_text)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(item_name.trim(), brand_id, category_id, colour.trim(), gender, price, photo, alt_text.trim());
    const link = db.prepare('INSERT OR IGNORE INTO item_tags (item_id, tag_id) VALUES (?, ?)');
    for (const tagId of tags) {
      link.run(result.lastInsertRowid, tagId);
    }
    return Number(result.lastInsertRowid);
  });

  try {
    res.status(201).json({ message: 'Item added', item_id: saveItem() });
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_FOREIGNKEY') {
      return res.status(400).json({ errors: ['That brand, category or tag does not exist'] });
    }
    console.error(error);
    res.status(500).json({ error: 'Something went wrong on the server' });
  }
});

app.listen(3000, () => {
  console.log('Fashione Catalogue is running at http://localhost:3000');
});
