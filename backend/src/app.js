const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const authRoutes = require('./routes/auth.routes');
const storesRoutes = require('./routes/stores.routes');
const ratingRoutes = require('./routes/rating.routes');
const adminRoutes = require('./routes/admin.routes');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(morgan('dev'));

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/stores', storesRoutes);
app.use('/api/v1/stores', ratingRoutes); 
app.use('/api/v1/admin', adminRoutes);

app.get('/api/v1/health', (req, res) => res.json({ status: 'ok' }));

app.use(errorHandler);

module.exports = app;
