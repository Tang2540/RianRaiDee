const express = require('express');
const { register, login, googleLogin, googleCallback, logout } = require('../console/auth.console');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/google', googleLogin);
router.get('/auth/google/callback', googleCallback);
router.post('/logout', logout);

module.exports = router;
