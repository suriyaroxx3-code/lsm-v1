import { Router } from 'express';
import {
  getWeeksByCourse,
  getWeekById,
  createWeek,
  updateWeek,
  deleteWeek,
} from '../controllers/weekController.js';

const router = Router({ mergeParams: true });

router.get('/',     getWeeksByCourse);
router.get('/:id',  getWeekById);
router.post('/',    createWeek);
router.put('/:id',  updateWeek);
router.delete('/:id', deleteWeek);

export default router;
