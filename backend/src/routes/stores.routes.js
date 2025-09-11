const express = require('express');
const { listStores, getStoreDetails } = require('../controllers/store.controller');
const auth = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', auth, listStores);
router.get('/:id', auth, getStoreDetails);

module.exports = router;
