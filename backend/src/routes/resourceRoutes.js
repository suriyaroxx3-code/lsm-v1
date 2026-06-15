import { Router } from 'express';
import {
  getResourcesByCourse,
  createResource,
  updateResource,
  deleteResource,
} from '../controllers/resourceController.js';

const router = Router({ mergeParams: true });

router.get('/',       getResourcesByCourse);
router.post('/',      createResource);
router.put('/:id',    updateResource);
router.delete('/:id', deleteResource);

export default router;
