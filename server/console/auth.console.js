const passport = require('passport');
const { User } = require('../models');
const bcrypt = require('bcrypt');

async function register(req, res) {
  const { displayName, email, password } = req.body;
  try {
    if (await User.findOne({ where: { username: email } })) return res.status(400).send('Email is already in use');
    if (await User.findOne({ where: { display_name: displayName } })) return res.status(400).send('Display name is already in use');
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ username: email, display_name: displayName, password: hashedPassword });
    res.status(201).send('User registered successfully');
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') return res.status(400).json({ err_msg: 'Username or email already exists' });
    res.status(500).send('Error registering user');
  }
}

function login(req, res, next) {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ message: info.message });
    req.logIn(user, (loginError) => {
      if (loginError) return next(loginError);
      return res.json({ message: 'Logged in successfully' });
    });
  })(req, res, next);
}

function googleLogin(req, res, next) {
  passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
}

function googleCallback(req, res, next) {
  passport.authenticate('google', {
    access_type: 'offline', scope: ['email', 'profile'], failureRedirect: '/login',
    successRedirect: 'http://localhost:5173'
  })(req, res, next);
}

function logout(req, res) {
  req.logout((err) => {
    if (err) return res.status(500).send({ message: 'Error logging out' });
    res.send({ message: 'Logged out successfully' });
  });
}

module.exports = { register, login, googleLogin, googleCallback, logout };
