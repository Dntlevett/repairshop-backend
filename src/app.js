const express = require("express");
const cors = require("cors");
const config = require("./config");
const routes = require("./routes");
const { errorHandler } = require("./middleware/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

// Simple health-check route
app.get("/health", (req, res) => {
  res.json({ status: "ok", env: config.env });
});

// API routes
app.use("/api", routes);

// Error handler
app.use(errorHandler);

module.exports = app;
