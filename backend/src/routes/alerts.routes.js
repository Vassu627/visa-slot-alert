const express = require("express");
const router = express.Router();
const validateAlert = require("../middleware/validateAlert");

const {
  getAlerts,
  createAlert,
  updateAlert,
  deleteAlert,
} = require("../controllers/alerts.controller");

router.get("/", getAlerts);
router.post("/", validateAlert, createAlert);
router.put("/:id", updateAlert);
router.delete("/:id", deleteAlert);

module.exports = router;
