// src/controllers/responderGroupController.js
const db = require("../models");
const ResponderGroup = db.ResponderGroup;
const GroupMember = db.GroupMember;
const Organization = db.Organization;

exports.createGroup = async (req, res) => {
  try {
    const { name, description, organizationId, members } = req.body;
    if (!name || !organizationId) return res.status(400).json({ error: "Name & organizationId required" });

    const group = await ResponderGroup.create({ name, description, organizationId });

    if (members?.length > 0) {
      const rows = members.map(m => ({ groupId: group.id, contactId: m }));
      await GroupMember.bulkCreate(rows);
    }

    res.status(201).json({ group });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getGroups = async (req, res) => {
  try {
    const data = await ResponderGroup.findAll({
      include: [
        { model: GroupMember, include: [{ model: db.EmergencyContact }] },
        { model: Organization }
      ]
    });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getGroupById = async (req, res) => {
  try {
    const id = req.params.id;
    const group = await ResponderGroup.findByPk(id, {
      include: [
        { model: GroupMember, include: [{ model: db.EmergencyContact }] },
        { model: Organization }
      ]
    });
    if (!group) return res.status(404).json({ error: "Group not found" });
    res.json(group);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateGroup = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, description, members } = req.body;

    const group = await ResponderGroup.findByPk(id);
    if (!group) return res.status(404).json({ error: "Group not found" });

    await group.update({ name: name ?? group.name, description: description ?? group.description });

    if (members) {
      await GroupMember.destroy({ where: { groupId: id } });
      const rows = members.map(m => ({ groupId: id, contactId: m }));
      await GroupMember.bulkCreate(rows);
    }

    res.json(group);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.deleteGroup = async (req, res) => {
  try {
    const id = req.params.id;
    await GroupMember.destroy({ where: { groupId: id } });
    await ResponderGroup.destroy({ where: { id } });
    res.json({ message: "Group deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
