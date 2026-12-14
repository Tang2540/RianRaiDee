const passport = require('passport');
const User = require('../models/users');
const bcrypt = require('bcrypt');

async function register(req, res) {
  const { displayName, email, password } = req.body;
  try {
    const existedEmail = await User.findOne({ username: email });
    const existedName = await User.findOne({ display_name: displayName });
    if (existedEmail) return res.status(400).send('à¸­à¸µà¹€à¸¡à¸¥à¸™à¸µà¹‰à¹„à¸”à¹‰à¸–à¸¹à¸à¹ƒà¸Šà¹‰à¸‡à¸²à¸™à¹à¸¥à¹‰à¸§');
    if (existedName) return res.status(400).send('à¸Šà¸·à¹ˆà¸­à¸™à¸µà¹‰à¸–à¸¹à¸à¹ƒà¸Šà¹‰à¸‡à¸²à¸™à¹à¸¥à¹‰à¸§');

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ username: email, display_name: displayName, password: hashedPassword });
    res.status(201).send('User registered successfully');
  } catch (err) {
    if (err.code === 11000) {
      res.status(400).json({ err_msg: 'Username or email already exists' });
    } else {
      res.status(500).send('Error registering user');
    }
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
    access_type: 'offline',
    scope: ['email', 'profile'],
    failureRedirect: '/login',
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
