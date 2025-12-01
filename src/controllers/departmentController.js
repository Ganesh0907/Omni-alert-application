// src/controllers/departmentController.js
const db = require('../models');
const Department = db.Department;
const Organization = db.Organization;
const Location = db.Location;

exports.createDepartment = async (req, res) => {
  try {
    const { name, organizationId, locationId } = req.body;
    if (!name || !organizationId || !locationId) {
      return res.status(400).json({ error: "Name, organizationId, locationId required" });
    }

    const org = await Organization.findByPk(organizationId);
    if (!org) return res.status(404).json({ error: "Organization not found" });

    const loc = await Location.findByPk(locationId);
    if (!loc) return res.status(404).json({ error: "Location not found" });

    const dept = await Department.create({ name, organizationId, locationId });
    return res.status(201).json(dept);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

exports.getDepartments = async (req, res) => {
  try {
    const { organizationId, locationId } = req.query;
    const where = {};

    if (organizationId) where.organizationId = organizationId;
    if (locationId) where.locationId = locationId;

    const list = await Department.findAll({ where });
    return res.json(list);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

exports.getDepartmentById = async (req, res) => {
  try {
    const dept = await Department.findByPk(req.params.id);
    if (!dept) return res.status(404).json({ error: "Department not found" });
    return res.json(dept);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

exports.updateDepartment = async (req, res) => {
  try {
    const dept = await Department.findByPk(req.params.id);
    if (!dept) return res.status(404).json({ error: "Department not found" });

    const { name, organizationId, locationId } = req.body;

    if (organizationId) {
      const org = await Organization.findByPk(organizationId);
      if (!org) return res.status(404).json({ error: "Organization not found" });
    }
    if (locationId) {
      const loc = await Location.findByPk(locationId);
      if (!loc) return res.status(404).json({ error: "Location not found" });
    }

    dept.name = name ?? dept.name;
    dept.organizationId = organizationId ?? dept.organizationId;
    dept.locationId = locationId ?? dept.locationId;

    await dept.save();
    return res.json(dept);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

exports.deleteDepartment = async (req, res) => {
  try {
    const dept = await Department.findByPk(req.params.id);
    if (!dept) return res.status(404).json({ error: "Department not found" });

    await dept.destroy();
    return res.json({ message: "Department deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};
