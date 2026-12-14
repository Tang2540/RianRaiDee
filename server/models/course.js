const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Course = sequelize.define('Course', {
  _id: { type: DataTypes.BIGINT.UNSIGNED, field: 'id', primaryKey: true, autoIncrement: true },
  course_id: { type: DataTypes.STRING(255), allowNull: true },
  name: { type: DataTypes.STRING(255), allowNull: true },
  desc: { type: DataTypes.TEXT, field: 'description', allowNull: true }
}, {
  tableName: 'courses',
  timestamps: false
});

module.exports = Course;
