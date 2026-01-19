const deviceModel = require("../models/device.model");
module.exports = {
  createDevice(data) {
    return deviceModel.createDevice(data);
  },
  listDevices(customer_id) {
    return deviceModel.getDevicesByCustomer(customer_id);
  },
  getDevice(id) {
    return deviceModel.getDeviceById(id);
  },
};
