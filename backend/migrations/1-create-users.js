'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('Users', {
        id: {
            type: Sequelize.UUID,
            primaryKey: true,
            defaultValue: Sequelize.literal('(UUID())')
        },
        name: { type: Sequelize.STRING(60), allowNull: false },
        email: { type: Sequelize.STRING(255), allowNull: false, unique: true },
        password_hash: { type: Sequelize.STRING(255), allowNull: false },
        address: { type: Sequelize.STRING(400), allowNull: true },
        role: { type: Sequelize.ENUM('admin', 'user', 'owner'), allowNull: false, defaultValue: 'user' },
        created_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
        updated_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });
    },

    down: async (queryInterface) => {
        await queryInterface.dropTable('Users');
    }
};
