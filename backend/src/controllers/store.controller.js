const db = require('../../models');
const { sequelize } = db;

async function listStores(req, res, next) {
    try {
        const { q, address, sortBy = 'overallRating', order = 'desc', page = 1, limit = 10 } = req.query;
        const offset = (page - 1) * limit;

        const whereClauses = [];
        const replacements = {};

        if (q) {
        whereClauses.push('(LOWER(s.name) LIKE :q OR LOWER(s.email) LIKE :q)');
        replacements.q = `%${q.toLowerCase()}%`;
        }
        if (address) {
        whereClauses.push('LOWER(s.address) LIKE :address');
        replacements.address = `%${address.toLowerCase()}%`;
        }

        const whereSql = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';

        const userId = req.user ? req.user.id : null;

        const sql = `
        SELECT s.id, s.name, s.address, s.email,
            COALESCE(avg_stats.avg_rating, 0) as overallRating,
            ur.user_rating as userRating
        FROM Stores s
        LEFT JOIN (
            SELECT store_id, AVG(rating) as avg_rating
            FROM Ratings
            GROUP BY store_id
        ) as avg_stats ON avg_stats.store_id = s.id
        LEFT JOIN (
            SELECT store_id, rating as user_rating
            FROM Ratings
            WHERE user_id = :userId
        ) as ur ON ur.store_id = s.id
        ${whereSql}
        ORDER BY ${sortBy === 'name' ? 's.name' : 'overallRating'} ${order === 'asc' ? 'ASC' : 'DESC'}
        LIMIT :limit OFFSET :offset
        `;

        const results = await sequelize.query(sql, {
        replacements: { ...replacements, userId, limit: parseInt(limit, 10), offset: parseInt(offset, 10) },
        type: sequelize.QueryTypes.SELECT
        });

        return res.json({ data: results, page: parseInt(page, 10) });
    } catch (err) {
        return next(err);
    }
}

async function getStoreDetails(req, res, next) {
    try {
        const { id } = req.params;
        const store = await db.Store.findByPk(id, {
        include: [
            {
            model: db.Rating,
            as: 'ratings',
            include: [{ model: db.User, as: 'user', attributes: ['id', 'name', 'email'] }]
            }
        ]
        });
        if (!store) return res.status(404).json({ error: 'Store not found' });

        const avg = await db.Rating.findAll({
        where: { storeId: id },
        attributes: [[db.Sequelize.fn('AVG', db.Sequelize.col('rating')), 'avgRating']]
        });

        const overallRating = parseFloat(avg[0].dataValues.avgRating) || 0;

        return res.json({ store, overallRating });
    } catch (err) {
        return next(err);
    }
}

module.exports = { listStores, getStoreDetails };
