import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db/database.js';
import { JWT_SECRET } from '../config.js';

const sign = (user) => jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
export function register(req, res) {
  const { name, email, password } = req.body;
  if (!name?.trim() || !email?.trim() || !password || password.length < 6)
    return res.status(400).json({ message: 'Completa nombre, correo y contraseña (mínimo 6 caracteres).' });
  const hash = bcrypt.hashSync(password, 10);
  db.run('INSERT INTO users(name,email,password) VALUES(?,?,?)', [name.trim(), email.trim().toLowerCase(), hash], function(err) {
    if (err) return res.status(409).json({ message: 'Ese correo ya está registrado.' });
    const user = { id: this.lastID, name: name.trim(), email: email.trim().toLowerCase(), role: 'user' };
    res.status(201).json({ token: sign(user), user });
  });
}
export function login(req, res) {
  const { email, password } = req.body;
  db.get('SELECT * FROM users WHERE email = ?', [email?.trim().toLowerCase()], (err, user) => {
    if (err || !user || !bcrypt.compareSync(password || '', user.password))
      return res.status(401).json({ message: 'Correo o contraseña incorrectos.' });
    const safe = { id: user.id, name: user.name, email: user.email, role: user.role };
    res.json({ token: sign(safe), user: safe });
  });
}
