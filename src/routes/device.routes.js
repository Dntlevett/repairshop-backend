const express = require("express");
const router = express.Router();
const deviceController = require("../controllers/device.controller");

router.post("/", deviceController.createDevice);
router.get("/", deviceController.listDevices);
router.get("/:id", deviceController.getDevice);

module.exports = router;
