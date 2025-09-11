'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('Stores', {
        id: {
            type: Sequelize.UUID,
            primaryKey: true,
            defaultValue: Sequelize.literal('(UUID())')
        },
        name: { type: Sequelize.STRING(200), allowNull: false },
        email: { type: Sequelize.STRING(255), allowNull: true },
        address: { type: Sequelize.STRING(400), allowNull: true },
        owner_id: { type: Sequelize.UUID, allowNull: true, references: { model: 'Users', key: 'id' }, onDelete: 'SET NULL' },
        created_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
        updated_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });
    },

    down: async (queryInterface) => {
        await queryInterface.dropTable('Stores');
    }
};
