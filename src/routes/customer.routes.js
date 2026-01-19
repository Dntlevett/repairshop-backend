const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customer.controller");
router.post("/", customerController.createCustomer);
router.get("/", customerController.listCustomers);
router.get("/:id", customerController.getCustomer);
module.exports = router;
