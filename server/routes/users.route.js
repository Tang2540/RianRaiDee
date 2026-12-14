const express = require('express');
const upload = require('../config/multer');
const {
  listUsers,
  getCurrentUser,
  getUser,
  changeName,
  uploadProfilePicture
} = require('../console/users.console');

const router = express.Router();

router.get('/', listUsers);
router.get('/me', getCurrentUser);
router.get('/:id', getUser);
router.post('/changeName', changeName);
router.post('/upload', upload.single('image'), uploadProfilePicture);

module.exports = router;
