const express = require("express");
const cors = require("cors");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const alertRoutes = require("./routes/alerts.routes");

const app = express();

app.use(express.json());
app.use(cors());
app.use(logger);

app.use("/alerts", alertRoutes);
app.use(errorHandler);
module.exports = app;
