const User = require('./users');
const Course = require('./course');
const Review = require('./reviews');

User.hasMany(Review, { foreignKey: 'user_id', as: 'reviews', onDelete: 'CASCADE' });
Review.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Course.hasMany(Review, { foreignKey: 'course_id', as: 'reviews', onDelete: 'CASCADE' });
Review.belongsTo(Course, { foreignKey: 'course_id', as: 'course' });

module.exports = { User, Course, Review };
