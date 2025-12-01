// src/controllers/locationController.js
const db = require('../models');
const Location = db.Location;
const Organization = db.Organization;

exports.createLocation = async (req, res) => {
  try {
    const { name, organizationId } = req.body;
    if (!name || !organizationId) return res.status(400).json({ error: "Name & organizationId required" });

    const org = await Organization.findByPk(organizationId);
    if (!org) return res.status(404).json({ error: "Organization not found" });

    const location = await Location.create({ name, organizationId });
    return res.status(201).json(location);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

exports.getLocations = async (req, res) => {
  try {
    const { organizationId } = req.query;
    const where = {};
    if (organizationId) where.organizationId = organizationId;

    const list = await Location.findAll({ where });
    return res.json(list);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

exports.getLocationById = async (req, res) => {
  try {
    const location = await Location.findByPk(req.params.id);
    if (!location) return res.status(404).json({ error: "Location not found" });
    return res.json(location);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

exports.updateLocation = async (req, res) => {
  try {
    const location = await Location.findByPk(req.params.id);
    if (!location) return res.status(404).json({ error: "Location not found" });

    const { name, organizationId } = req.body;
    if (organizationId) {
      const org = await Organization.findByPk(organizationId);
      if (!org) return res.status(404).json({ error: "Organization not found" });
    }

    location.name = name ?? location.name;
    location.organizationId = organizationId ?? location.organizationId;

    await location.save();
    return res.json(location);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

exports.deleteLocation = async (req, res) => {
  try {
    const location = await Location.findByPk(req.params.id);
    if (!location) return res.status(404).json({ error: "Location not found" });

    await location.destroy();
    return res.json({ message: "Location deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};
