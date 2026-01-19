const knex = require("knex");
const config = require("../config");

// const db = knex({
//   client: "mysql2",
//   connection: {
//     host: config.DB_HOST,
//     user: config.DB_USER,
//     password: config.DB_PASSWORD,
//     database: config.DB_NAME,
//   },
// });

// module.exports = db;

const db = knex({
  client: "mysql2",
  connection: {
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: config.db.name,
  },
});
module.exports = db;
