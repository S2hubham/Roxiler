const request = require('supertest');
const app = require('../src/app');
const db = require('../models');

let userToken;
let storeId;

beforeAll(async () => {
    await db.sequelize.sync({ force: true });
    const bcrypt = require('bcrypt');
    // create user and store
    const user = await db.User.create({
        id: require('uuid').v4(),
        name: 'Normal User Test WithLongNameX',
        email: 'rateuser@example.com',
        passwordHash: await bcrypt.hash('User@1234', 10),
        role: 'user'
    });
    const store = await db.Store.create({
        id: require('uuid').v4(),
        name: 'Test Store ABC',
        email: 's@t.com',
        address: 'Somewhere'
    });
    storeId = store.id;
    // login to get token
    const loginRes = await request(app).post('/api/v1/auth/login').send({
        email: 'rateuser@example.com',
        password: 'User@1234'
    });
    userToken = loginRes.body.token;
});

afterAll(async () => {
    await db.sequelize.close();
});

describe('Rating upsert', () => {
    test('create rating then update', async () => {
        const res1 = await request(app)
        .post(`/api/v1/stores/${storeId}/rating`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ rating: 4, comment: 'Nice' });

        expect(res1.statusCode).toBe(200);
        expect(res1.body.message).toMatch(/created|updated/);

        const res2 = await request(app)
        .post(`/api/v1/stores/${storeId}/rating`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ rating: 2, comment: 'Changed' });

        expect(res2.statusCode).toBe(200);
        expect(res2.body.message).toMatch(/updated/);
        expect(res2.body.overallRating).toBeDefined();
    });
});
