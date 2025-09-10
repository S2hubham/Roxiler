module.exports = function requireRole(allowed = []) {
    return (req, res, next) => {
        const { user } = req;
        if (!user || !allowed.includes(user.role)) {
        return res.status(403).json({ error: 'Forbidden: insufficient role' });
        }
        return next();
    };
};
