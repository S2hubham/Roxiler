'use strict';

const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

module.exports = {
    up: async (queryInterface) => {
        // create 3 normal users
        const users = [
        {
            id: uuidv4(),
            name: 'Normal User One WithLongNameHere',
            email: 'user1@example.com',
            password_hash: await bcrypt.hash('User@1234', 10),
            address: 'Mumbai',
            role: 'user',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: uuidv4(),
            name: 'Normal User Two WithLongNameHere',
            email: 'user2@example.com',
            password_hash: await bcrypt.hash('User@1234', 10),
            address: 'Pune',
            role: 'user',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: uuidv4(),
            name: 'Store Owner One WithLongNameHere',
            email: 'owner1@example.com',
            password_hash: await bcrypt.hash('Owner@1234', 10),
            address: 'Bengaluru',
            role: 'owner',
            created_at: new Date(),
            updated_at: new Date()
        }
        ];

        await queryInterface.bulkInsert('Users', users);

        const stores = [
        {
            id: uuidv4(),
            name: 'Cafe Sunrise',
            email: 'sunrise@stores.com',
            address: 'Marine Drive, Mumbai',
            owner_id: users[2].id,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: uuidv4(),
            name: 'Baker Street Bakes',
            email: 'baker@stores.com',
            address: 'FC Road, Pune',
            owner_id: null,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: uuidv4(),
            name: 'Green Grocery',
            email: 'green@stores.com',
            address: 'Koramangala, Bengaluru',
            owner_id: null,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: uuidv4(),
            name: 'Tech Books Store',
            email: 'books@stores.com',
            address: 'MG Road, Bengaluru',
            owner_id: null,
            created_at: new Date(),
            updated_at: new Date()
        }
        ];

        await queryInterface.bulkInsert('Stores', stores);

        const ratings = [
        {
            id: uuidv4(),
            user_id: users[0].id,
            store_id: stores[0].id,
            rating: 5,
            comment: 'Excellent place!',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: uuidv4(),
            user_id: users[0].id,
            store_id: stores[1].id,
            rating: 4,
            comment: 'Nice bakery',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: uuidv4(),
            user_id: users[1].id,
            store_id: stores[0].id,
            rating: 3,
            comment: 'Okay experience',
            created_at: new Date(),
            updated_at: new Date()
        }
        ];

        await queryInterface.bulkInsert('Ratings', ratings);
    },

    down: async (queryInterface) => {
        await queryInterface.bulkDelete('Ratings', null);
        await queryInterface.bulkDelete('Stores', null);
        await queryInterface.bulkDelete('Users', { email: ['user1@example.com', 'user2@example.com', 'owner1@example.com'] });
    }
};
