const Joi = require('joi');

const nameSchema = Joi.string().min(20).max(60).required();
const addressSchema = Joi.string().max(400).allow('', null);
const emailSchema = Joi.string().email().required();
const passwordSchema = Joi.string()
.pattern(new RegExp('^(?=.*[A-Z])(?=.*[!@#$%^&*()_\\-+=\\[\\]{};:\\\'"\\\\|,.<>\\/?]).{8,16}$'))
.required()
.messages({
    'string.pattern.base': 'Password must be 8-16 chars, include one uppercase and one special char'
});

const registerSchema = Joi.object({
    body: Joi.object({
        name: nameSchema,
        email: emailSchema,
        address: addressSchema,
        password: passwordSchema
    })
});

const loginSchema = Joi.object({
    body: Joi.object({
        email: emailSchema,
        password: Joi.string().required()
    })
});

module.exports = { registerSchema, loginSchema };
