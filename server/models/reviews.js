const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Review = sequelize.define('Review', {
  _id: { type: DataTypes.BIGINT.UNSIGNED, field: 'id', primaryKey: true, autoIncrement: true },
  course_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: true },
  grade: { type: DataTypes.STRING(255), allowNull: true },
  sec: { type: DataTypes.STRING(255), allowNull: true },
  year: { type: DataTypes.STRING(255), allowNull: true },
  publish_date: { type: DataTypes.STRING(255), allowNull: true }
}, {
  tableName: 'reviews',
  timestamps: false,
  indexes: [{ fields: ['course_id'] }, { fields: ['user_id'] }]
});

module.exports = Review;
