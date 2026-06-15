import Announcement from '../models/Announcement.js';

export const getAnnouncementsByCourse = async (req, res) => {
  try {
    const announcements = await Announcement.findAll({
      where: { courseId: req.params.courseId },
      order: [['createdAt', 'DESC']],
    });
    res.json(announcements);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.create({
      ...req.body,
      courseId: req.params.courseId,
    });
    res.status(201).json(announcement);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByPk(req.params.id);
    if (!announcement) return res.status(404).json({ error: 'Announcement not found' });
    await announcement.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
