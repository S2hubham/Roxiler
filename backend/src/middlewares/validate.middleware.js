module.exports = (schema) => (req, res, next) => {
    const toValidate = {};
    if (schema.params) toValidate.params = req.params;
    if (schema.query) toValidate.query = req.query;
    if (schema.body) toValidate.body = req.body;

    const { error } = schema.validate(toValidate, { abortEarly: false, allowUnknown: false });
    if (error) {
        const details = error.details.map((d) => d.message);
        return res.status(400).json({ error: details.join(', ') });
    }
    return next();
};
