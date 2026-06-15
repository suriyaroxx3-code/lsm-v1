import { Router } from 'express';
import {
  getAnnouncementsByCourse,
  createAnnouncement,
  deleteAnnouncement,
} from '../controllers/announcementController.js';

const router = Router({ mergeParams: true });

router.get('/',     getAnnouncementsByCourse);
router.post('/',    createAnnouncement);
router.delete('/:id', deleteAnnouncement);

export default router;
