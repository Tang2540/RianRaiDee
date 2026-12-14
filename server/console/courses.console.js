const Course = require('../models/course');
const Review = require('../models/reviews');
const { ObjectId } = require('mongoose').Types;

async function listCourses(req, res) {
  const courses = await Course.find({});
  res.send(courses);
}

async function getSuggestions(req, res) {
  const { q } = req.query;
  if (!q || q.length <= 2) return res.send([]);

  try {
    const courses = await Course.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { course_id: { $regex: q, $options: 'i' } }
      ]
    }).limit(5);
    res.send(courses.map(course => ({ type: 'course', ...course.toObject() })));
  } catch (error) {
    console.error('Error querying database:', error);
    if (!res.headersSent) res.status(500).json({ error: 'An error occurred while fetching suggestions' });
  }
}

async function getCourse(req, res) {
  const { id } = req.params;
  const course = await Course.findById(id);
  const review = await Review.aggregate([
    { $match: { course_id: new ObjectId(id) } },
    { $lookup: { from: 'users', localField: 'user_id', foreignField: '_id', as: 'user' } },
    { $unwind: '$user' },
    {
      $project: {
        course_id: 1, user_id: 1, content: 1, grade: 1, sec: 1, year: 1, publish_date: 1,
        'user.display_name': 1, 'user.picture': 1
      }
    }
  ]);
  res.send({ course, review });
}

module.exports = { listCourses, getSuggestions, getCourse };
