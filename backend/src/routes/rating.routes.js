const express = require('express');
const auth = require('../middlewares/auth.middleware');
const { upsertRating, listRatingsForStore } = require('../controllers/rating.controller');
const validate = require('../middlewares/validate.middleware');
const { ratingSchema } = require('../validators/rating.schemas');
const requireRole = require('../middlewares/role.middleware');

const router = express.Router({ mergeParams: true });

router.post('/:id/rating', auth, validate(ratingSchema), upsertRating);

router.get('/:id/ratings', auth, requireRole(['owner', 'admin']), listRatingsForStore);

module.exports = router;
