const typeorm = require('typeorm');
require('dotenv').config();

exports.dataSource = new typeorm.DataSource({
    type : 'mysql',
    host: process.env.DB_HOST,
    port: +process.env.DB_PORT,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: 'jsTypeorm',
    entities : [require('./entity.js')],
    synchronize : true,

})