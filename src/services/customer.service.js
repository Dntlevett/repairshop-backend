const customerModel = require("../models/customer.model");

async function createCustomer(data) {
  if (!data.name || !data.phone) {
    const err = new Error("Name and phone are required");
    err.status = 400;
    throw err;
  }
  return customerModel.createCustomer(data);
}

async function listCustomers() {
  return customerModel.getAllCustomers();
}
async function getCustomer(id) {
  const customer = await customerModel.getCustomerById(id);
  if (!customer) {
    const err = new Error("Customer not found");
    err.status = 404;
    throw err;
  }
  return customer;
}
module.exports = {
  createCustomer,
  listCustomers,
  getCustomer,
};
