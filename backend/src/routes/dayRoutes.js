import { Router } from 'express';
import {
  getDaysByWeek,
  getDayById,
  createDay,
  updateDay,
  deleteDay,
} from '../controllers/dayController.js';

const router = Router({ mergeParams: true });

router.get('/',     getDaysByWeek);
router.get('/:id',  getDayById);
router.post('/',    createDay);
router.put('/:id',  updateDay);
router.delete('/:id', deleteDay);

export default router;
