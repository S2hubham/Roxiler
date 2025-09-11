// src/routes/auth.routes.js
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');

const { register, login, me } = require('../controllers/auth.controller');
const { registerSchema, loginSchema } = require('../validators/auth.schemas');

// Register (signup)
router.post('/signup', validate(registerSchema), register);

// Login
router.post('/login', validate(loginSchema), login);

// Get current user
router.get('/me', authMiddleware, me);

module.exports = router;
