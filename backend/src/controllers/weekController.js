import Week from '../models/Week.js';
import Day from '../models/Day.js';

export const getWeeksByCourse = async (req, res) => {
  try {
    const weeks = await Week.findAll({
      where: { courseId: req.params.courseId },
      include: [{ model: Day, as: 'days', order: [['dayNumber', 'ASC']] }],
      order: [['weekNumber', 'ASC']],
    });
    res.json(weeks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getWeekById = async (req, res) => {
  try {
    const week = await Week.findByPk(req.params.id, {
      include: [{ model: Day, as: 'days', order: [['dayNumber', 'ASC']] }],
    });
    if (!week) return res.status(404).json({ error: 'Week not found' });
    res.json(week);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createWeek = async (req, res) => {
  try {
    const week = await Week.create({ ...req.body, courseId: req.params.courseId });
    res.status(201).json(week);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateWeek = async (req, res) => {
  try {
    const week = await Week.findByPk(req.params.id);
    if (!week) return res.status(404).json({ error: 'Week not found' });
    await week.update(req.body);
    res.json(week);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteWeek = async (req, res) => {
  try {
    const week = await Week.findByPk(req.params.id);
    if (!week) return res.status(404).json({ error: 'Week not found' });
    await week.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
