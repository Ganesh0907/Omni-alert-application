const db = require('../models');
const Organization = db.Organization;

// Create Organization
exports.createOrganization = async (req, res) => {
  try {
    const { name, type, status, description } = req.body;

    if (!name || !type || !status) {
      return res.status(400).json({ error: "Name, type and status are required" });
    }

    const org = await Organization.create({ name, type, status, description });
    return res.status(201).json(org);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

// Get All Organizations
exports.getOrganizations = async (req, res) => {
  try {
    const organizations = await Organization.findAll({
      order: [['id', 'ASC']]
    });

    return res.json(organizations);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

// Get organization by ID
exports.getOrganizationById = async (req, res) => {
  try {
    const org = await Organization.findByPk(req.params.id);
    if (!org) return res.status(404).json({ error: 'Organization not found' });

    return res.json(org);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

// Update Organization
exports.updateOrganization = async (req, res) => {
  try {
    const { name, type, status, description } = req.body;

    const org = await Organization.findByPk(req.params.id);
    if (!org) return res.status(404).json({ error: 'Organization not found' });

    org.name = name ?? org.name;
    org.type = type ?? org.type;
    org.status = status ?? org.status;
    org.description = description ?? org.description;

    await org.save();
    return res.json(org);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};

// Delete Organization
exports.deleteOrganization = async (req, res) => {
  try {
    const org = await Organization.findByPk(req.params.id);
    if (!org) return res.status(404).json({ error: 'Organization not found' });

    await org.destroy();
    return res.json({ message: "Organization deleted successfully" });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal error" });
  }
};
