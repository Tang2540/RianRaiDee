const express = require('express');

const authRoutes = require('./auth.route');
const courseRoutes = require('./courses.route');
const userRoutes = require('./users.route');
const reviewRoutes = require('./reviews.route');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/api/course', courseRoutes);
router.use('/api/profile', userRoutes);
router.use('/api/review', reviewRoutes);

module.exports = router;
