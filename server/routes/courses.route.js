const express = require('express');
const { listCourses, getSuggestions, getCourse } = require('../console/courses.console');

const router = express.Router();

router.get('/', listCourses);
router.get('/suggestions', getSuggestions);
router.get('/:id', getCourse);

module.exports = router;
