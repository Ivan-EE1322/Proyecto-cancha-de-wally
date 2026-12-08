import { Router } from 'express';
import { listCourts, createCourt, updateCourt, deleteCourt } from '../controllers/courtController.js';
import { auth, adminOnly } from '../middlewares/auth.js';
const router = Router();
router.get('/', listCourts);
router.post('/', auth, adminOnly, createCourt);
router.put('/:id', auth, adminOnly, updateCourt);
router.delete('/:id', auth, adminOnly, deleteCourt);
export default router;
