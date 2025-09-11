// src/controllers/auth.controller.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../../models');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

async function register(req, res, next) {
    try{
        const { name, email, password, address } = req.body;

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already exists' });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            passwordHash,
            address,
            role: 'user',
        });

        return res.status(201).json({
            message: 'User created successfully',
            userId: user.id,
        });
    } 
    catch(err){
        return next(err);
    }
}

async function login(req, res, next) {
    try{
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const match = await bcrypt.compare(password, user.passwordHash);
        if (!match) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

        return res.json({
            message: 'Login successful',
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role },
        });
    } 
    catch (err) {
        return next(err);
    }
}

async function me(req, res, next) {
    try {
        const user = await User.findByPk(req.user.id, { attributes: { exclude: ['passwordHash'] } });
        return res.json({ user });
    } catch (err) {
        return next(err);
    }
}

module.exports = { register, login, me };
