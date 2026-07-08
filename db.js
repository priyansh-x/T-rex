const Database = require("better-sqlite3")
const db = new Database('launches.db')

db.exec(`
    CREATE TABLE IF NOT EXISTS launches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    date TEXT,
    status TEXT
    )    
    `)

module.exports = db;
