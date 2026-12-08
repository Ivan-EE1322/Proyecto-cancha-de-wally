import db from '../db/database.js';
export function listCourts(req, res) {
  db.all('SELECT * FROM courts ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ message: 'No se pudieron cargar las canchas.' });
    res.json(rows);
  });
}
export function createCourt(req, res) {
  const { name, location, description = '' } = req.body;
  if (!name?.trim() || !location?.trim()) return res.status(400).json({ message: 'Nombre y ubicación son obligatorios.' });
  db.run('INSERT INTO courts(name,location,description) VALUES(?,?,?)', [name.trim(), location.trim(), description], function(err) {
    if (err) return res.status(500).json({ message: 'No se pudo crear la cancha.' });
    res.status(201).json({ id: this.lastID, name, location, description, active: 1 });
  });
}
export function updateCourt(req, res) {
  const { name, location, description, active } = req.body;
  db.run('UPDATE courts SET name=?, location=?, description=?, active=? WHERE id=?',
    [name, location, description || '', active ? 1 : 0, req.params.id], function(err) {
      if (err) return res.status(500).json({ message: 'No se pudo actualizar la cancha.' });
      if (!this.changes) return res.status(404).json({ message: 'Cancha no encontrada.' });
      res.json({ message: 'Cancha actualizada.' });
    });
}
export function deleteCourt(req, res) {
  db.get('SELECT COUNT(*) AS total FROM reservations WHERE court_id=? AND status="active"', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ message: 'Error al verificar reservas.' });
    if (row.total) return res.status(409).json({ message: 'No puedes eliminar una cancha con reservas activas. Desactívala.' });
    db.run('DELETE FROM courts WHERE id=?', [req.params.id], function(e) {
      if (e) return res.status(500).json({ message: 'No se pudo eliminar la cancha.' });
      if (!this.changes) return res.status(404).json({ message: 'Cancha no encontrada.' });
      res.json({ message: 'Cancha eliminada.' });
    });
  });
}
