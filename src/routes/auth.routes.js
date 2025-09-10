const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../../models');
const Joi = require('joi');
const authMiddleware = require('../middlewares/auth.middleware');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

const signupSchema = Joi.object({
    name: Joi.string().min(3).max(60).required(),
    email: Joi.string().email().required(),
    password: Joi.string()
        .min(8)
        .max(16)
        .pattern(new RegExp('(?=.*[A-Z])(?=.*[!@#$%^&*])'))
        .required(),
    address: Joi.string().max(400).required(),
});

const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
});


router.post('/signup', async (req, res, next) => {
    try {
        const { error, value } = signupSchema.validate(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });

        const existingUser = await User.findOne({ where: { email: value.email } });
        if (existingUser) return res.status(400).json({ error: 'Email already exists' });

        const hashedPassword = await bcrypt.hash(value.password, 10);

        const newUser = await User.create({
        ...value,
        password: hashedPassword,
        role: 'user', 
        });

        res.status(201).json({ message: 'User created successfully', userId: newUser.id });
    } 
    catch (err){
        next(err);
    }
});

router.post('/login', async (req, res, next) => {
    try {
        const { error, value } = loginSchema.validate(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });

        const user = await User.findOne({ where: { email: value.email } });
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });

        const match = await bcrypt.compare(value.password, user.password);
        if (!match) return res.status(401).json({ error: 'Invalid credentials' });

        const token = jwt.sign(
        { id: user.id, role: user.role },
        JWT_SECRET,
        { expiresIn: '7d' }
        );

        res.json({
        message: 'Login successful',
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
        });
    } catch (err) {
        next(err);
    }
});

router.get('/me', authMiddleware, async (req, res, next) => {
    try {
        const user = await User.findByPk(req.user.id, { attributes: { exclude: ['password'] } });
        res.json({ user });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
