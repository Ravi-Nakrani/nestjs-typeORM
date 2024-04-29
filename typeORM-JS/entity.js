const EntitySchema = require('typeorm').EntitySchema

module.exports = new EntitySchema({
    name : 'User',
    tableName : 'users',
    columns : {
        id : {
            type : "int",
            primary : true,
            generated : true,
        },
        firstname : {
            type : "varchar",
        },
        lastname : {
            type : "varchar",
        },
    },


})