const request = require('supertest');
const app = require('../src/app');
const db = require('../models');

beforeAll(async () => {
    await db.sequelize.sync({ force: true });
    
    const bcrypt = require('bcrypt');
    await db.User.create({
        id: require('uuid').v4(),
        name: 'System Administrator AdminUserXxxxxx',
        email: 'admin@example.com',
        passwordHash: await bcrypt.hash('Admin@123', 10),
        role: 'admin'
    });
});

afterAll(async () => {
  await db.sequelize.close();
});

describe('Auth', () => {
    test('register and login', async () => {
        const registerRes = await request(app).post('/api/v1/auth/register').send({
        name: 'Normal User Test WithLongNameX',
        email: 'testuser@example.com',
        address: 'Test city',
        password: 'User@1234'
        });
        expect(registerRes.statusCode).toBe(201);
        expect(registerRes.body.token).toBeDefined();

        const loginRes = await request(app).post('/api/v1/auth/login').send({
        email: 'testuser@example.com',
        password: 'User@1234'
        });
        expect(loginRes.statusCode).toBe(200);
        expect(loginRes.body.token).toBeDefined();
    });
});
