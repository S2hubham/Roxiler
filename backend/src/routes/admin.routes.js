const express = require('express');
const auth = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');
const adminController = require('../controllers/admin.controller');
const validate = require('../middlewares/validate.middleware');
const { registerSchema } = require('../validators/auth.schemas');

const router = express.Router();

router.use(auth);
router.get('/stats', requireRole(['admin']), adminController.stats);
router.post('/users', requireRole(['admin']), validate(registerSchema), adminController.createUser);
router.get('/users', requireRole(['admin']), adminController.listUsers);
router.get('/stores', requireRole(['admin']), adminController.listStores);

module.exports = router;
