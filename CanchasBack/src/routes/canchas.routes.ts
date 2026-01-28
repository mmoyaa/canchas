import { Router } from 'express';
import {
  getCanchas,
  getCanchaById,
  createCancha,
  updateCancha,
  deleteCancha
} from '../controllers/canchas.controller';

const router = Router();

router.get('/', getCanchas);
router.get('/:id', getCanchaById);
router.post('/', createCancha);
router.put('/:id', updateCancha);
router.delete('/:id', deleteCancha);

export default router;
