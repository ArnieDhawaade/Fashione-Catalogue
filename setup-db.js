const fs = require('fs');
const Database = require('better-sqlite3');

fs.rmSync('database/fashione_catalogue.db', { force: true });

const db = new Database('database/fashione_catalogue.db');

db.exec(fs.readFileSync('database/schema.sql', 'utf8'));
db.exec(fs.readFileSync('database/seed.sql', 'utf8'));
db.close();

console.log('Database created!');

require('./export-json');
