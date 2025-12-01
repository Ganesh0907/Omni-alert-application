// src/controllers/emergencyContactController.js
const db = require("../models");
const EmergencyContact = db.EmergencyContact;
const Organization = db.Organization;

exports.createContact = async (req, res) => {
  try {
    const { fullName, role, organizationId, phone, email } = req.body;
    if (!fullName || !role || !organizationId || !phone || !email)
      return res.status(400).json({ error: "All fields are required" });

    const org = await Organization.findByPk(organizationId);
    if (!org) return res.status(404).json({ error: "Organization not found" });

    const contact = await EmergencyContact.create({ fullName, role, organizationId, phone, email });
    res.status(201).json(contact);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getContacts = async (req, res) => {
  try {
    const list = await EmergencyContact.findAll({
      order: [["id", "ASC"]],
      include: [{ model: Organization }]
    });
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getContactById = async (req, res) => {
  try {
    const item = await EmergencyContact.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: "Contact not found" });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateContact = async (req, res) => {
  try {
    const id = req.params.id;
    const item = await EmergencyContact.findByPk(id);
    if (!item) return res.status(404).json({ error: "Contact not found" });

    const { fullName, role, organizationId, phone, email } = req.body;
    if (organizationId) {
      const org = await Organization.findByPk(organizationId);
      if (!org) return res.status(404).json({ error: "Organization not found" });
    }

    await item.update({ fullName: fullName ?? item.fullName, role: role ?? item.role, organizationId: organizationId ?? item.organizationId, phone: phone ?? item.phone, email: email ?? item.email });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.deleteContact = async (req, res) => {
  try {
    const item = await EmergencyContact.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: "Contact not found" });

    await item.destroy();
    res.json({ message: "Contact deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
