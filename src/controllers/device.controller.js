const deviceService = require("../services/device.service");

exports.createDevice = async (req, res, next) => {
  try {
    console.log("Incoming POST /devices:", req.body);
    const device = await deviceService.createDevice(req.body);
    res.status(201).json(device);
  } catch (err) {
    console.error("Error creating device:", err);
    next(err);
  }
};

exports.listDevices = async (req, res, next) => {
  try {
    const devices = await deviceService.listDevices(req.query.customer_id);
    res.json(devices);
  } catch (err) {
    next(err);
  }
};

exports.getDevice = async (req, res, next) => {
  try {
    const device = await deviceService.getDevice(req.params.id);
    res.json(device);
  } catch (err) {
    next(err);
  }
};
