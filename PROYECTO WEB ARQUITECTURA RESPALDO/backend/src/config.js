const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('remodelpro', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
});

module.exports = sequelize;
