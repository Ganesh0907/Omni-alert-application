// src/controllers/colorCodeController.js
const db = require('../models');
const ColorCode = db.ColorCode;
const PrimaryResponder = db.PrimaryResponder;
const SecondaryResponder = db.SecondaryResponder;
const TertiaryResponder = db.TertiaryResponder;
const Organization = db.Organization;

exports.createColorCode = async (req, res) => {
  try {
    const { codeName, organizationId, codeColor, category, description,
            primaryResponders = [], secondaryResponders = [], tertiaryResponders = [] } = req.body;

    if (!codeName || !organizationId || !codeColor) {
      return res.status(400).json({ error: 'codeName, organizationId and codeColor are required' });
    }

    const org = await Organization.findByPk(organizationId);
    if (!org) return res.status(404).json({ error: 'Organization not found' });

    const color = await ColorCode.create({ codeName, organizationId, codeColor, category, description });

    // Helper fn to bulk create responders
    const createResponders = async (Model, items) => {
      if (!Array.isArray(items) || items.length === 0) return;
      const rows = items.map(it => ({
        colorCodeId: color.id,
        groupId: it.groupId || null,
        contactId: it.contactId || null,
        methods: it.methods || []
      }));
      await Model.bulkCreate(rows);
    };

    await createResponders(PrimaryResponder, primaryResponders);
    await createResponders(SecondaryResponder, secondaryResponders);
    await createResponders(TertiaryResponder, tertiaryResponders);

    const created = await ColorCode.findByPk(color.id, {
      include: [
        { model: PrimaryResponder },
        { model: SecondaryResponder },
        { model: TertiaryResponder }
      ]
    });

    return res.status(201).json(created);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message || 'Internal error' });
  }
};

exports.getColorCodes = async (req, res) => {
  try {
    const { organizationId } = req.query;
    const where = {};
    if (organizationId) where.organizationId = organizationId;

    const list = await ColorCode.findAll({
      where,
      order: [['id', 'ASC']],
      include: [{ model: PrimaryResponder }, { model: SecondaryResponder }, { model: TertiaryResponder }]
    });
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getColorCodeById = async (req, res) => {
  try {
    const item = await ColorCode.findByPk(req.params.id, {
      include: [{ model: PrimaryResponder }, { model: SecondaryResponder }, { model: TertiaryResponder }]
    });
    if (!item) return res.status(404).json({ error: 'ColorCode not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateColorCode = async (req, res) => {
  try {
    const id = req.params.id;
    const color = await ColorCode.findByPk(id);
    if (!color) return res.status(404).json({ error: 'ColorCode not found' });

    const { codeName, organizationId, codeColor, category, description,
            primaryResponders, secondaryResponders, tertiaryResponders } = req.body;

    if (organizationId) {
      const org = await Organization.findByPk(organizationId);
      if (!org) return res.status(404).json({ error: 'Organization not found' });
    }

    color.codeName = codeName ?? color.codeName;
    color.organizationId = organizationId ?? color.organizationId;
    color.codeColor = codeColor ?? color.codeColor;
    color.category = category ?? color.category;
    color.description = description ?? color.description;

    await color.save();

    // Replace responders if arrays provided (client sends full lists per level)
    if (Array.isArray(primaryResponders)) {
      await PrimaryResponder.destroy({ where: { colorCodeId: id } });
      if (primaryResponders.length) {
        const rows = primaryResponders.map(it => ({
          colorCodeId: id,
          groupId: it.groupId || null,
          contactId: it.contactId || null,
          methods: it.methods || []
        }));
        await PrimaryResponder.bulkCreate(rows);
      }
    }

    if (Array.isArray(secondaryResponders)) {
      await SecondaryResponder.destroy({ where: { colorCodeId: id } });
      if (secondaryResponders.length) {
        const rows = secondaryResponders.map(it => ({
          colorCodeId: id,
          groupId: it.groupId || null,
          contactId: it.contactId || null,
          methods: it.methods || []
        }));
        await SecondaryResponder.bulkCreate(rows);
      }
    }

    if (Array.isArray(tertiaryResponders)) {
      await TertiaryResponder.destroy({ where: { colorCodeId: id } });
      if (tertiaryResponders.length) {
        const rows = tertiaryResponders.map(it => ({
          colorCodeId: id,
          groupId: it.groupId || null,
          contactId: it.contactId || null,
          methods: it.methods || []
        }));
        await TertiaryResponder.bulkCreate(rows);
      }
    }

    const updated = await ColorCode.findByPk(id, {
      include: [{ model: PrimaryResponder }, { model: SecondaryResponder }, { model: TertiaryResponder }]
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.deleteColorCode = async (req, res) => {
  try {
    const id = req.params.id;
    const color = await ColorCode.findByPk(id);
    if (!color) return res.status(404).json({ error: 'ColorCode not found' });

    // cascade remove responders
    await PrimaryResponder.destroy({ where: { colorCodeId: id } });
    await SecondaryResponder.destroy({ where: { colorCodeId: id } });
    await TertiaryResponder.destroy({ where: { colorCodeId: id } });

    await color.destroy();
    res.json({ message: 'ColorCode deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
