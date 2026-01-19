const db = require("../db/db");
module.exports = {
  createDevice(data) {
    return db("devices").insert(data);
  },
  getDevicesByCustomer(customer_id) {
    return db("devices").where({ customer_id });
  },
  getDeviceById(id) {
    return db("devices").where({ id }).first();
  },
};
