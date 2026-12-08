import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(__dirname, '../../database');
fs.mkdirSync(dir, { recursive: true });
const db = new sqlite3.Database(path.join(dir, 'wally.sqlite'));

db.serialize(() => {
  db.run('PRAGMA foreign_keys = ON');
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user','admin')),
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS courts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    location TEXT NOT NULL,
    description TEXT DEFAULT '',
    active INTEGER NOT NULL DEFAULT 1
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id),
    court_id INTEGER NOT NULL REFERENCES courts(id),
    date TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','cancelled')),
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`);
  db.run('CREATE INDEX IF NOT EXISTS idx_reservations_slot ON reservations(court_id,date,status,start_time,end_time)');
  db.get('SELECT COUNT(*) AS total FROM courts', (err, row) => {
    if (!err && row.total === 0) {
      const stmt = db.prepare('INSERT INTO courts(name,location,description) VALUES(?,?,?)');
      stmt.run('Cancha Wally 1', 'Coliseo principal', 'Cancha cubierta con red y demarcación reglamentaria.');
      stmt.run('Cancha Wally 2', 'Coliseo auxiliar', 'Cancha cubierta para entrenamientos y partidos.');
      stmt.finalize();
    }
  });
});
export default db;
