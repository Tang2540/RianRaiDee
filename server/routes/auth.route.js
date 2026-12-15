const express = require('express');
const { z } = require('zod');
const { register, login, googleLogin, googleCallback, logout } = require('../console/auth.console');
const validate = require('../middleware/validate');
const requireAuth = require('../middleware/require-auth');

const email = z.string().trim().email();
const registerSchema = z.object({
  displayName: z.string().trim().min(1).max(50),
  email,
  password: z.string().min(8).max(100)
});
const loginSchema = z.object({
  username: email,
  password: z.string().min(1, 'Password is required')
});

const router = express.Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.get('/google', googleLogin);
router.get('/auth/google/callback', googleCallback);
router.post('/logout', requireAuth, logout);

module.exports = router;
