const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const User = sequelize.define('User', {
  _id: { type: DataTypes.BIGINT.UNSIGNED, field: 'id', primaryKey: true, autoIncrement: true },
  username: { type: DataTypes.STRING(255), allowNull: false, unique: true },
  display_name: { type: DataTypes.STRING(255), allowNull: true },
  password: { type: DataTypes.STRING(255), allowNull: true },
  picture: { type: DataTypes.STRING(255), defaultValue: 'file-1729787623224.jpg' },
  googleId: { type: DataTypes.STRING(255), field: 'google_id', allowNull: true, unique: true }
}, {
  tableName: 'users',
  timestamps: false,
  defaultScope: { attributes: { exclude: ['password'] } }
});

module.exports = User;
