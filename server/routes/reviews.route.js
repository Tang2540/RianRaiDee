const express = require('express');
const { createReview } = require('../console/reviews.console');

const router = express.Router();

router.post('/:id', createReview);

module.exports = router;
