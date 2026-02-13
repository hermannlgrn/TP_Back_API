const { Sequelize } = require('sequelize')
const sequelize = new Sequelize(
    'db_articles_api',
    'root',
    '',
    {
        host: 'localhost',
        dialect: 'mysql',
        logging: console.log
    }
)
module.exports = sequelize