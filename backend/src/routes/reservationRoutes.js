import { Router } from 'express';
import { listReservations, createReservation, cancelReservation } from '../controllers/reservationController.js';
import { auth } from '../middlewares/auth.js';
const router = Router();
router.use(auth);
router.get('/', listReservations);
router.post('/', createReservation);
router.patch('/:id/cancel', cancelReservation);
export default router;
