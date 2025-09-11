'use strict';

const bcrypt = require('bcrypt');

module.exports = {
    up: async (queryInterface) => {
        const passwordHash = await bcrypt.hash('Admin@123', 10); // secure default password; change in production
        await queryInterface.bulkInsert('Users', [
        {
            id: require('uuid').v4(),
            name: 'System Administrator AdminUserXxxxxx',
            email: 'admin@example.com',
            password_hash: passwordHash,
            address: 'Headquarters Address',
            role: 'admin',
            created_at: new Date(),
            updated_at: new Date()
        }
        ]);
    },

    down: async (queryInterface) => {
        await queryInterface.bulkDelete('Users', { email: 'admin@example.com' });
    }
};
