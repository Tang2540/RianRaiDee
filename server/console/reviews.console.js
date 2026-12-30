const { Review, Course } = require('../models');

async function createReview(req, res) {
  const { content, grade, sec, year, publish_date } = req.body;
  const { id } = req.params;
  try {
    await Review.create({ course_id: id, user_id: req.user._id, content, grade, sec, year, publish_date });
    const course = await Course.findByPk(id);
    const review = await Review.findAll({
      where: { course_id: id },
      include: [{ model: User, as: 'user', attributes: ['display_name', 'picture'] }]
    });
    res.status(201).send({ course, review });
  } catch (err) {
    res.status(500).send(err);
  }
}

module.exports = { createReview };
