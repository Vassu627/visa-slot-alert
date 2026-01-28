const fs = require("fs");
const path = require("path");
const { v4: uuid4 } = require("uuid");

const filePath = path.join(__dirname, "../data/alerts.json");

const readAlerts = () => {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};

const writeAlerts = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

exports.getAlerts = (req, res, next) => {
  try {
    let alerts = readAlerts();
    const { country, status, page = 1, limit = 5 } = req.query;

    if (country) {
      alerts = alerts.filter(
        (a) => a.country.trim().toLowerCase() === country.trim().toLowerCase(),
      );
    }

    if (status) {
      alerts = alerts.filter(
        (a) => a.status.trim().toLowerCase() === status.trim().toLowerCase(),
      );
    }

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const paginatedAlerts = alerts.slice(startIndex, endIndex);

    res.status(200).json({
      total: alerts.length,
      page: Number(page),
      limit: Number(limit),
      data: paginatedAlerts,
    });
  } catch (err) {
    next(err);
  }
};

exports.createAlert = (req, res, next) => {
  try {
    const { country, city, visaType } = req.body;
    if (!country || !city || !visaType) {
      return res.status(400).json({ error: "Missing Fields" });
    }

    const alerts = readAlerts();
    const newAlert = {
      id: uuid4(),
      country,
      city,
      visaType,
      status: "Active",
      createdAt: new Date().toISOString(),
    };

    alerts.push(newAlert);
    writeAlerts(alerts);
    res.status(201).json(newAlert);
  } catch (err) {
    next(err);
  }
};

exports.updateAlert = (req, res, next) => {
  try {
    const alerts = readAlerts();
    const { id } = req.params;
    const { status } = req.body;

    const alert = alerts.find((a) => a.id === id);
    if (!alert) {
      return res.status(404).json({ error: "Alert not found" });
    }

    alert.status = status || alert.status;
    writeAlerts(alerts);

    res.status(200).json(alert);
  } catch (err) {
    next(err);
  }
};

exports.deleteAlert = (req, res, next) => {
  try {
    const alerts = readAlerts();
    const { id } = req.params;

    const index = alerts.findIndex((a) => a.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Alert not found" });
    }

    alerts.splice(index, 1);
    writeAlerts(alerts);

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
