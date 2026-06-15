import Resource from '../models/Resource.js';

export const getResourcesByCourse = async (req, res) => {
  try {
    const resources = await Resource.findAll({
      where: { courseId: req.params.courseId },
      order: [['createdAt', 'ASC']],
    });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createResource = async (req, res) => {
  try {
    const resource = await Resource.create({
      ...req.body,
      courseId: req.params.courseId,
    });
    res.status(201).json(resource);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateResource = async (req, res) => {
  try {
    const resource = await Resource.findByPk(req.params.id);
    if (!resource) return res.status(404).json({ error: 'Resource not found' });
    await resource.update(req.body);
    res.json(resource);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findByPk(req.params.id);
    if (!resource) return res.status(404).json({ error: 'Resource not found' });
    await resource.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
