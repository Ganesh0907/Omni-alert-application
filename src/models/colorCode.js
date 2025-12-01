// src/models/colorCode.js
module.exports = (sequelize, DataTypes) => {
  const ColorCode = sequelize.define('ColorCode', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    codeName: { type: DataTypes.STRING, allowNull: false, field: 'codename' },
    organizationId: { type: DataTypes.INTEGER, allowNull: false, field: 'organizationid' },
    codeColor: { type: DataTypes.STRING, allowNull: false, field: 'codecolor' }, // e.g. "#FF0000" or "Red"
    category: { type: DataTypes.STRING, allowNull: true, field: 'category' },
    description: { type: DataTypes.TEXT, allowNull: true, field: 'description' }
  }, {
    tableName: 'color_codes',
    timestamps: true
  });

  return ColorCode;
};
