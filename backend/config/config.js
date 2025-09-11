require('dotenv').config();

const common = {
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || null,
    database: process.env.DB_NAME || 'store_ratings_dev',
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: process.env.DB_DIALECT || 'mysql',
    logging: false
};

module.exports = {
    development: {
        ...common
    },
    test: {
        username: process.env.DB_USERNAME || 'root',
        password: process.env.DB_PASSWORD || null,
        database: process.env.TEST_DB_NAME || ':memory:',
        host: process.env.DB_HOST || '127.0.0.1',
        dialect: process.env.DB_DIALECT_TEST || (process.env.NODE_ENV === 'test' ? 'sqlite' : 'mysql'),
        storage: process.env.NODE_ENV === 'test' ? ':memory:' : undefined,
        logging: false
    },
    production: {
        ...common,
        logging: false
    }
};
