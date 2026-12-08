import express from 'express';
import cors from 'cors';
import { PORT } from './config.js';
import './db/database.js';
import authRoutes from './routes/authRoutes.js';
import courtRoutes from './routes/courtRoutes.js';
import reservationRoutes from './routes/reservationRoutes.js';

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'ok', app: 'WALLY RESERVAS' }));
app.use('/api/auth', authRoutes);
app.use('/api/courts', courtRoutes);
app.use('/api/reservations', reservationRoutes);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Error interno del servidor.' });
});
app.listen(PORT, () => console.log(`WALLY RESERVAS API en http://localhost:${PORT}`));
