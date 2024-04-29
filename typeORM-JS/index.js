const { dataSource } = require("./datasource");

dataSource.initialize().then(() => console.log("Database initialized successfully"))
.catch((err) => console.error(err));