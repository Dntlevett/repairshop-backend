// const express = require("express");
// const router = express.Router();

// // Temporary test router
// router.get("/test", (req, res) => {
//   res.json({ message: "API is working" });
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
router.use("/devices", require("./device.routes"));

router.use("/customers", require("./customer.routes"));
router.get("/test", (req, res) => {
  res.json({ message: "API is working" });
});
module.exports = router;
