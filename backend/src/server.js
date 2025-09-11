const app = require('./app');
const db = require('../models');

const PORT = process.env.PORT || 4000;

async function start() {
    try{
        await db.sequelize.authenticate();
        // await db.sequelize.sync({ alter: true });
        console.log('Database connected.');

        app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
        });
    } 
    catch (err) {
        console.error('Unable to connect to the database:', err);
        process.exit(1);
    }
}

start();
