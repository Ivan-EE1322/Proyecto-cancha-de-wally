import db from '../db/database.js';

export function listReservations(req, res) {
  const sql = `SELECT r.*, c.name AS court_name, c.location, u.name AS user_name, u.email AS user_email
    FROM reservations r JOIN courts c ON c.id=r.court_id JOIN users u ON u.id=r.user_id
    ${req.user.role === 'admin' ? '' : 'WHERE r.user_id=?'} ORDER BY r.date DESC, r.start_time`;
  db.all(sql, req.user.role === 'admin' ? [] : [req.user.id], (err, rows) => {
    if (err) return res.status(500).json({ message: 'No se pudieron cargar las reservas.' });
    res.json(rows);
  });
}

export function createReservation(req, res) {
  const { court_id, date, start_time, end_time } = req.body;
  if (!court_id || !/^\d{4}-\d{2}-\d{2}$/.test(date || '') ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(start_time || '') ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(end_time || '') || start_time >= end_time) {
    return res.status(400).json({ message: 'Verifica cancha, fecha y horario. La hora final debe ser posterior a la inicial.' });
  }
  db.serialize(() => {
    db.run('BEGIN IMMEDIATE TRANSACTION');
    db.get('SELECT id FROM courts WHERE id=? AND active=1', [court_id], (err, court) => {
      if (err || !court) {
        return db.run('ROLLBACK', () => res.status(404).json({ message: 'La cancha no existe o está deshabilitada.' }));
      }
      db.get(`SELECT id FROM reservations
        WHERE court_id=? AND date=? AND status='active'
        AND start_time < ? AND end_time > ? LIMIT 1`,
        [court_id, date, end_time, start_time], (e, conflict) => {
          if (e || conflict) {
            return db.run('ROLLBACK', () => res.status(e ? 500 : 409).json({
              message: e ? 'Error al verificar disponibilidad.' : 'Ese horario ya está reservado. Elige otro horario.'
            }));
          }
          db.run(`INSERT INTO reservations(user_id,court_id,date,start_time,end_time)
            VALUES(?,?,?,?,?)`, [req.user.id, court_id, date, start_time, end_time], function(insertErr) {
              if (insertErr) return db.run('ROLLBACK', () => res.status(500).json({ message: 'No se pudo registrar la reserva.' }));
              const id = this.lastID;
              db.run('COMMIT', (commitErr) => {
                if (commitErr) return res.status(500).json({ message: 'No se pudo confirmar la reserva.' });
                res.status(201).json({ id, message: '¡Reserva de Wally confirmada!' });
              });
            });
        });
    });
  });
}

export function cancelReservation(req, res) {
  db.get('SELECT * FROM reservations WHERE id=?', [req.params.id], (err, row) => {
    if (err || !row) return res.status(404).json({ message: 'Reserva no encontrada.' });
    if (req.user.role !== 'admin' && row.user_id !== req.user.id)
      return res.status(403).json({ message: 'Solo puedes cancelar tus propias reservas.' });
    if (row.status === 'cancelled') return res.status(400).json({ message: 'La reserva ya está cancelada.' });
    db.run('UPDATE reservations SET status="cancelled" WHERE id=?', [req.params.id], function(e) {
      if (e) return res.status(500).json({ message: 'No se pudo cancelar la reserva.' });
      res.json({ message: 'Reserva cancelada.' });
    });
  });
}
