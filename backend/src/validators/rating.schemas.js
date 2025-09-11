const Joi = require('joi');

const ratingSchema = Joi.object({
    body: Joi.object({
        rating: Joi.number().integer().min(1).max(5).required(),
        comment: Joi.string().allow('', null)
    }),
    params: Joi.object({
        id: Joi.string().guid({ version: 'uuidv4' }).required()
    })
});

module.exports = { ratingSchema };
