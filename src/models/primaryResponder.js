// src/models/primaryResponder.js
module.exports = (sequelize, DataTypes) => {
  const PrimaryResponder = sequelize.define('PrimaryResponder', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    colorCodeId: { type: DataTypes.INTEGER, allowNull: false, field: 'colorcodeid' },
    groupId: { type: DataTypes.INTEGER, allowNull: true, field: 'groupid' },
    contactId: { type: DataTypes.INTEGER, allowNull: true, field: 'contactid' },
    // store notification methods as JSON array: ["Voice","SMS","Email"]
    methods: { type: DataTypes.JSONB, allowNull: true, defaultValue: [], field: 'methods' }
  }, {
    tableName: 'primary_responders',
    timestamps: false
  });

  return PrimaryResponder;
};
