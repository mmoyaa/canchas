import { Router } from 'express';
import {
  getAfiliados,
  getAfiliadoById,
  createAfiliado,
  updateAfiliado,
  deleteAfiliado
} from '../controllers/afiliados.controller';

const router = Router();

router.get('/', getAfiliados);
router.get('/:id', getAfiliadoById);
router.post('/', createAfiliado);
router.put('/:id', updateAfiliado);
router.delete('/:id', deleteAfiliado);

export default router;
