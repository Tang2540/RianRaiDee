const dotenv = require('dotenv');
const { Sequelize } = require('sequelize');

dotenv.config();

const sequelize = new Sequelize(
  process.env.MYSQL_DATABASE || 'rianraidee',
  process.env.MYSQL_USER || 'root',
  process.env.MYSQL_PASSWORD || '',
  {
    host: process.env.MYSQL_HOST || '127.0.0.1',
    port: Number(process.env.MYSQL_PORT || 3306),
    dialect: 'mysql',
    dialectOptions: {
      allowPublicKeyRetrieval: 'true',
    },
    logging: false
  }
);

async function connectDatabase() {
  await sequelize.authenticate();
  console.log(`MySQL connected to ${process.env.MYSQL_DATABASE || 'rianraidee'}`);
}

module.exports = { sequelize, connectDatabase };
