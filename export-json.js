const fs = require('fs');
const Database = require('better-sqlite3');

const db = new Database('database/fashione_catalogue.db', { readonly: true });

const items = db.prepare(`
  SELECT items.item_id, items.item_name, brands.brand_name, categories.category_name,
         items.colour, items.gender, items.price, items.image_file, items.alt_text,
         (SELECT group_concat(tags.tag_name, ', ')
            FROM item_tags JOIN tags ON item_tags.tag_id = tags.tag_id
           WHERE item_tags.item_id = items.item_id) AS tags
  FROM items
  JOIN brands ON items.brand_id = brands.brand_id
  JOIN categories ON items.category_id = categories.category_id
  ORDER BY items.item_name`).all();

fs.mkdirSync('public/data', { recursive: true });
fs.writeFileSync('public/data/catalogue.json', JSON.stringify(items, null, 2));

console.log('Exported ' + items.length + ' items to public/data/catalogue.json');
