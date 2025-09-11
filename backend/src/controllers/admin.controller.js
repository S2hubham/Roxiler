const { v4: uuidv4 } = require('uuid');
const db = require('../../models');

async function stats(req, res, next) {
    try {
        const totalUsers = await db.User.count();
        const totalStores = await db.Store.count();
        const totalRatings = await db.Rating.count();
        return res.json({ totalUsers, totalStores, totalRatings });
    } catch (err) {
        return next(err);
    }
}

async function createUser(req, res, next) {
    try {
        const { name, email, password, address, role } = req.body;
        const bcrypt = require('bcrypt');
        const existing = await db.User.findOne({ where: { email } });
        if (existing) return res.status(400).json({ error: 'Email already in use' });
        const passwordHash = await bcrypt.hash(password, 10);
        const user = await db.User.create({
        id: uuidv4(),
        name,
        email,
        passwordHash,
        address,
        role: role || 'user'
        });
        return res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        return next(err);
    }
}

async function listUsers(req, res, next) {
    try {
        const { q, role, sortBy = 'name', order = 'asc', page = 1, limit = 20 } = req.query;
        const offset = (page - 1) * limit;

        const where = {};
        if (q) {
        where.name = { [db.Sequelize.Op.like]: `%${q}%` };
        }
        if (role) where.role = role;

        const users = await db.User.findAndCountAll({
        where,
        attributes: ['id', 'name', 'email', 'address', 'role'],
        order: [[sortBy, order]],
        limit: parseInt(limit, 10),
        offset: parseInt(offset, 10)
        });

        return res.json({ data: users.rows, total: users.count, page: parseInt(page, 10) });
    } catch (err) {
        return next(err);
    }
}

async function listStores(req, res, next) {
    try {
        const stores = await db.Store.findAll({
        include: [
            {
            model: db.Rating,
            as: 'ratings',
            attributes: []
            }
        ],
        attributes: [
            'id',
            'name',
            'email',
            'address',
            [db.Sequelize.fn('AVG', db.Sequelize.col('ratings.rating')), 'avgRating']
        ],
        group: ['Store.id'],
        order: [['name', 'asc']]
        });

        return res.json({ data: stores });
    } catch (err) {
        return next(err);
    }
}

module.exports = { stats, createUser, listUsers, listStores };
