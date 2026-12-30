'use strict';

async function getTableNames(queryInterface) {
  const tables = await queryInterface.showAllTables();
  return new Set(tables.map(table => (typeof table === 'string' ? table : table.tableName).toLowerCase()));
}

module.exports = {
  async up(queryInterface, Sequelize) {
    const existingTables = await getTableNames(queryInterface);

    if (!existingTables.has('users')) await queryInterface.createTable('users', {
      id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false, autoIncrement: true, primaryKey: true },
      username: { type: Sequelize.STRING(255), allowNull: false, unique: true },
      display_name: { type: Sequelize.STRING(255), allowNull: true },
      password: { type: Sequelize.STRING(255), allowNull: true },
      picture: { type: Sequelize.STRING(255), allowNull: false, defaultValue: 'file-1729787623224.jpg' },
      google_id: { type: Sequelize.STRING(255), allowNull: true, unique: true }
    });

    if (!existingTables.has('courses')) await queryInterface.createTable('courses', {
      id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false, autoIncrement: true, primaryKey: true },
      course_id: { type: Sequelize.STRING(255), allowNull: true },
      name: { type: Sequelize.STRING(255), allowNull: true },
      description: { type: Sequelize.TEXT, allowNull: true }
    });

    if (!existingTables.has('reviews')) await queryInterface.createTable('reviews', {
      id: { type: Sequelize.BIGINT.UNSIGNED, allowNull: false, autoIncrement: true, primaryKey: true },
      course_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: 'courses', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      user_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      content: { type: Sequelize.TEXT, allowNull: true },
      grade: { type: Sequelize.STRING(255), allowNull: true },
      sec: { type: Sequelize.STRING(255), allowNull: true },
      year: { type: Sequelize.STRING(255), allowNull: true },
      publish_date: { type: Sequelize.STRING(255), allowNull: true }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('reviews');
    await queryInterface.dropTable('courses');
    await queryInterface.dropTable('users');
  }
};
