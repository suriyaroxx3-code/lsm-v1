import Day from '../models/Day.js';

export const getDaysByWeek = async (req, res) => {
  try {
    const days = await Day.findAll({
      where: { weekId: req.params.weekId },
      order: [['dayNumber', 'ASC']],
    });
    res.json(days);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getDayById = async (req, res) => {
  try {
    const day = await Day.findByPk(req.params.id);
    if (!day) return res.status(404).json({ error: 'Day not found' });
    res.json(day);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createDay = async (req, res) => {
  try {
    const day = await Day.create({ ...req.body, weekId: req.params.weekId });
    res.status(201).json(day);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateDay = async (req, res) => {
  try {
    const day = await Day.findByPk(req.params.id);
    if (!day) return res.status(404).json({ error: 'Day not found' });
    await day.update({ ...req.body, lastUpdated: new Date() });
    res.json(day);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteDay = async (req, res) => {
  try {
    const day = await Day.findByPk(req.params.id);
    if (!day) return res.status(404).json({ error: 'Day not found' });
    await day.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
