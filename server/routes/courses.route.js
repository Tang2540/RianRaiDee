const express = require('express');
const { z } = require('zod');
const { listCourses, getSuggestions, getCourse } = require('../console/courses.console');
const validate = require('../middleware/validate');

const suggestionQuerySchema = z.object({
  q: z.string().trim().max(100).optional()
});

const router = express.Router();

router.get('/', listCourses);
router.get('/suggestions', validate(suggestionQuerySchema, 'query'), getSuggestions);
router.get('/:id', getCourse);

module.exports = router;
