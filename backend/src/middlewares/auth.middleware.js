const { verify } = require('../utils/jwt.util');
const db = require('../../models');

module.exports = async function authMiddleware(req, res, next) {
    try {
        const header = req.headers.authorization;
        if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Authorization required' });
        }
        const token = header.split(' ')[1];
        const payload = verify(token);
        const user = await db.User.findByPk(payload.id);
        if (!user) return res.status(401).json({ error: 'Invalid token user' });

        req.user = { id: user.id, role: user.role, email: user.email };
        return next();
    } catch (err) {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }
};
