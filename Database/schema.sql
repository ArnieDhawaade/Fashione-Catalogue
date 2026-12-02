CREATE TABLE brands (
    brand_id    INTEGER PRIMARY KEY AUTOINCREMENT,
    brand_name  VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE categories ( 
    category_id     INTEGER PRIMARY KEY AUTOINCREMENT,
    category_name   VARCHAR(30) NOT NULL UNIQUE
);

CREATE TABLE items (
    item_id     INTEGER PRIMARY KEY AUTOINCREMENT,
    item_name   VARCHAR(80)     NOT NULL,
    brand_id    INTEGER         NOT NULL,
    category_id INTEGER         NOT NULL,
    colour      VARCHAR(20)     NOT NULL,
    gender      VARCHAR(10)     NOT NULL CHECK (gender IN ('Male', 'Female', 'Unisex')),
    price       DECIMAL(7,2)    NOT NULL CHECK (price >= 0),
    image_file  VARCHAR(100),
    alt_text    VARCHAR(150)    NOT NULL,
    FOREIGN KEY (brand_id)      REFERENCES brands(brand_id),
    FOREIGN KEY (category_id)   REFERENCES categories(category_id)
);

CREATE TABLE tags (
    tag_id      INTEGER PRIMARY KEY AUTOINCREMENT,
    tag_name    VARCHAR(30) NOT NULL UNIQUE
);

CREATE TABLE item_tags ( 
    item_id INTEGER NOT NULL,
    tag_id  INTEGER NOT NULL,
    PRIMARY KEY (item_id, tag_id),
    FOREIGN KEY (item_id) REFERENCES items(item_id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tags(tag_id)
);

CREATE INDEX idx_items_brands     ON items(brand_id);
CREATE INDEX idx_items_category   ON items(category_id);
CREATE INDEX idx_items_price      ON items(price);