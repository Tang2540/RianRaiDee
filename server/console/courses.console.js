const { Op } = require('sequelize');
const { Course, Review, User } = require('../models');

async function listCourses(req, res) {
  res.send(await Course.findAll());
}

async function getSuggestions(req, res) {
  const { q } = req.validatedQuery || req.query;
  if (!q || q.length <= 2) return res.send([]);
  try {
    const courses = await Course.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${q}%` } },
          { course_id: { [Op.like]: `%${q}%` } }
        ]
      },
      limit: 5
    });
    res.send(courses.map(course => ({ type: 'course', ...course.toJSON() })));
  } catch (error) {
    console.error('Error querying database:', error);
    if (!res.headersSent) res.status(500).json({ error: 'An error occurred while fetching suggestions' });
  }
}

async function getCourse(req, res) {
  const course = await Course.findByPk(req.params.id);
  const review = await Review.findAll({
    where: { course_id: req.params.id },
    include: [{ model: User, as: 'user', attributes: ['display_name', 'picture'] }]
  });
  res.send({ course, review });
}

module.exports = { listCourses, getSuggestions, getCourse };
