// src/models/emergencyContact.js

module.exports = (sequelize, DataTypes) => {
  const EmergencyContact = sequelize.define(
    "EmergencyContact",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },

      // CamelCase field → DB lower-case column
      fullName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "fullname",
      },

      role: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "role",
      },

      phone: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "phone",
      },

      email: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "email",
      },

      // DB column is lowercase "organizationid"
      organizationId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "organizationid",
      },

      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: "createdat",
      },

      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: "updatedat",
      },
    },
    {
      tableName: "emergency_contacts",
      timestamps: true,
    }
  );

  return EmergencyContact;
};
