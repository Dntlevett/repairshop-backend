// const db = require("../config/db");

// async function createCustomer(data) {
//   const [result] = await db.query([
//     data.name,
//     data.phone,
//     data.email,
//     data.address_line1,
//     data.address_line2,
//     data.city,
//     data.postal_code,
//   ]);
//   return { id: result.inserId, ...data };
// }

// async function getAllCustomers() {
//   const [rows] = await db.query(`SELECT * FROM customers ORDER BY id DESC`);
//   return rows;
// }

// async function getCustomerById(id) {
//   const [rows] = await db.query(`SELECT * FROM customers WHERE id = ?`, [id]);
//   return rows[0];
// }

// module.exports = {
//   createCustomer,
//   getAllCustomers,
//   getCustomerById,
// };
const db = require("../db/db");

module.exports = {
  createCustomer(data) {
    return db("customers").insert(data);
  },

  getAllCustomers() {
    return db("customers").select("*");
  },

  getCustomerById(id) {
    return db("customers").where({ id }).first();
  },
};
