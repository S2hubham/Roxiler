const db = require('../../models');
const { v4: uuidv4 } = require('uuid');

async function upsertRating(req, res, next) {
    try {
        const { id: storeId } = req.params;
        const { rating, comment } = req.body;
        const userId = req.user.id;

        const store = await db.Store.findByPk(storeId);
        if (!store) return res.status(404).json({ error: 'Store not found' });

        const [record, created] = await db.Rating.findOrCreate({
        where: { userId, storeId },
        defaults: {
            id: uuidv4(),
            userId,
            storeId,
            rating,
            comment
        }
        });

        if (!created) {
        record.rating = rating;
        record.comment = comment;
        await record.save();
        }

        const avgResult = await db.Rating.findAll({
        where: { storeId },
        attributes: [[db.Sequelize.fn('AVG', db.Sequelize.col('rating')), 'avgRating']]
        });
        const overallRating = parseFloat(avgResult[0].dataValues.avgRating) || 0;

        return res.json({ message: created ? 'Rating created' : 'Rating updated', rating: record, overallRating });
    } catch (err) {
        return next(err);
    }
}

async function listRatingsForStore(req, res, next) {
    try {
        const { id: storeId } = req.params;
        const store = await db.Store.findByPk(storeId);
        if (!store) return res.status(404).json({ error: 'Store not found' });

        const ratings = await db.Rating.findAll({
        where: { storeId },
        include: [{ model: db.User, as: 'user', attributes: ['id', 'name', 'email', 'address'] }]
        });

        const avgResult = await db.Rating.findAll({
        where: { storeId },
        attributes: [[db.Sequelize.fn('AVG', db.Sequelize.col('rating')), 'avgRating']]
        });
        const average = parseFloat(avgResult[0].dataValues.avgRating) || 0;

        return res.json({ storeId, average, ratings });
    } catch (err) {
        return next(err);
    }
}

module.exports = { upsertRating, listRatingsForStore };
