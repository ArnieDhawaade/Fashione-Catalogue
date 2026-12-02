SELECT items.item_name, brands.brand_name, categories.category_name, items.price
FROM items
JOIN brands ON items.brand_id = brands.brand_id
JOIN categories ON items.category_id = categories.category_id;

SELECT item_name, price FROM items
JOIN categories ON items.category_id = categories.category_id
WHERE categories.category_name = 'Footwear';

SELECT item_name, price FROM items WHERE price <= 60 ORDER BY price ASC;

SELECT item_name FROM items WHERE item_name LIKE '%jacket%';

SELECT items.item_name, tags.tag_name
FROM items
JOIN item_tags ON items.item_id = item_tags.item_id
JOIN tags ON item_tags.tag_id = tags.tag_id
WHERE tags.tag_name = 'Formal';

SELECT items.item_name, items.price
FROM items
JOIN brands ON items.brand_id = brands.brand_id
WHERE brands.brand_name = 'Maison Margelia' AND items.gender = 'Male'
ORDER BY items.price DESC;

SELECT brands.brand_name, COUNT(*) AS total_items, ROUND(AVG(items.price), 2) AS average_price
FROM items
JOIN brands ON items.brand_id = brands.brand_id
GROUP BY brands.brand_name
ORDER BY total_items DESC;

SELECT tags.tag_name, COUNT(*) AS items_with_tag
FROM tags
JOIN item_tags ON tags.tag_id = item_tags.tag_id
GROUP BY tags.tag_name
ORDER BY items_with_tag DESC;

SELECT DISTINCT colour FROM items ORDER BY colour;
