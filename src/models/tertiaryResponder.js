// src/models/tertiaryResponder.js
module.exports = (sequelize, DataTypes) => {
  const TertiaryResponder = sequelize.define('TertiaryResponder', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    colorCodeId: { type: DataTypes.INTEGER, allowNull: false, field: 'colorcodeid' },
    groupId: { type: DataTypes.INTEGER, allowNull: true, field: 'groupid' },
    contactId: { type: DataTypes.INTEGER, allowNull: true, field: 'contactid' },
    methods: { type: DataTypes.JSONB, allowNull: true, defaultValue: [], field: 'methods' }
  }, {
    tableName: 'tertiary_responders',
    timestamps: false
  });

  return TertiaryResponder;
};
