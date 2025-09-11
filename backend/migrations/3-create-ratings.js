'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('Ratings', {
        id: {
            type: Sequelize.UUID,
            primaryKey: true,
            defaultValue: Sequelize.literal('(UUID())')
        },
        user_id: { type: Sequelize.UUID, allowNull: false, references: { model: 'Users', key: 'id' }, onDelete: 'CASCADE' },
        store_id: { type: Sequelize.UUID, allowNull: false, references: { model: 'Stores', key: 'id' }, onDelete: 'CASCADE' },
        rating: { type: Sequelize.INTEGER, allowNull: false },
        comment: { type: Sequelize.TEXT, allowNull: true },
        created_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
        updated_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
        });
        await queryInterface.addConstraint('Ratings', {
        fields: ['user_id', 'store_id'],
        type: 'unique',
        name: 'uniq_user_store'
        });
    },

    down: async (queryInterface) => {
        await queryInterface.dropTable('Ratings');
    }
};
