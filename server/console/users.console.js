const { User, Review, Course } = require('../models');

async function listUsers(req, res) {
  res.send(await User.findAll());
}

async function getCurrentUser(req, res) {
  if (!req.isAuthenticated()) return res.status(401).send({ message: 'Not authenticated' });
  res.send({ user: await User.findByPk(req.user._id) });
}

async function getUser(req, res) {
  const user = await User.findByPk(req.params.id);
  const reviews = await Review.findAll({
    where: { user_id: req.params.id },
    include: [{ model: Course, as: 'course', attributes: ['name'] }]
  });
  res.send({ user, reviews });
}

async function changeName(req, res) {
  if (!req.isAuthenticated()) return res.status(401).json({ error: 'User not authenticated' });
  try {
    await User.update({ display_name: req.body.displayName }, { where: { _id: req.user._id } });
    res.send({ user: await User.findByPk(req.user._id) });
  } catch (error) {
    console.error('Error updating display name:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function uploadProfilePicture(req, res) {
  if (!req.isAuthenticated()) return res.status(401).json({ error: 'User not authenticated' });
  if (!req.file) return res.status(400).json({ error: 'No image file uploaded' });
  try {
    await User.update({ picture: req.file.filename }, { where: { _id: req.user._id } });
    res.json({ message: 'Profile picture updated successfully' });
  } catch (error) {
    console.error('Error updating profile picture:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = { listUsers, getCurrentUser, getUser, changeName, uploadProfilePicture };
