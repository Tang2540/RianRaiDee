const express = require('express');
const { z } = require('zod');
const upload = require('../config/multer');
const validate = require('../middleware/validate');
const requireAuth = require('../middleware/require-auth');
const {
  listUsers,
  getCurrentUser,
  getUser,
  changeName,
  uploadProfilePicture
} = require('../console/users.console');

const changeNameSchema = z.object({
  displayName: z.string().trim().min(1).max(50)
});

const router = express.Router();

router.get('/', listUsers);
router.get('/me', requireAuth, getCurrentUser);
router.get('/:id', getUser);
router.post('/changeName', requireAuth, validate(changeNameSchema), changeName);
router.post('/upload', requireAuth, upload.single('image'), uploadProfilePicture);

module.exports = router;
