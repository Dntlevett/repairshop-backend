const customerService = require("../services/customer.service");

exports.createCustomer = async (req, res, next) => {
  try {
    console.log("Incoming POST /customers:", req.body); // 👈 log the request
    const customer = await customerService.createCustomer(req.body);
    console.log("Customer created:", customer); // 👈 log the DB result
    res.status(201).json(customer);
  } catch (err) {
    console.error("Error creating customer:", error); // 👈 log errors
    next(err);
  }
};
exports.listCustomers = async (req, res, next) => {
  try {
    const customers = await customerService.listCustomers();
    res.json(customers);
  } catch (err) {
    next(err);
  }
};
exports.getCustomer = async (req, res, next) => {
  try {
    const customer = await customerService.getCustomer(req.params.id);
    res.json(customer);
  } catch (err) {
    next(err);
  }
};
