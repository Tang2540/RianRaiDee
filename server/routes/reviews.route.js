const express = require('express');
const { z } = require('zod');
const { createReview } = require('../console/reviews.console');
const validate = require('../middleware/validate');
const requireAuth = require('../middleware/require-auth');

const reviewSchema = z.object({
  content: z.string().trim().min(1).max(5000),
  grade: z.string().trim().min(1),
  sec: z.union([z.string(), z.number()]),
  year: z.union([z.string(), z.number()]),
  publish_date: z.string().optional()
});

const router = express.Router();

router.post('/:id', requireAuth, validate(reviewSchema), createReview);

module.exports = router;
