const Sequelize = require("sequelize");
const sequelize = require("../config/database"); // Correct DB config

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// =======================
// Load Models
// =======================

db.User = require("./user")(sequelize, Sequelize.DataTypes);
db.Organization = require("./organization")(sequelize, Sequelize.DataTypes);
db.Location = require("./location")(sequelize, Sequelize.DataTypes);
db.Department = require("./department")(sequelize, Sequelize.DataTypes);
db.ColorCode = require('./colorCode')(sequelize, Sequelize.DataTypes);
db.PrimaryResponder = require('./primaryResponder')(sequelize, Sequelize.DataTypes);
db.SecondaryResponder = require('./secondaryResponder')(sequelize, Sequelize.DataTypes);
db.TertiaryResponder = require('./tertiaryResponder')(sequelize, Sequelize.DataTypes);

// ✅ FIXED MODEL IMPORT (Correct file name)
db.EmergencyContact = require("./emergencyContact")(sequelize, Sequelize.DataTypes);

// Other models
db.ResponderGroup = require("./responderGroup")(sequelize, Sequelize.DataTypes);
db.GroupMember = require("./groupMember")(sequelize, Sequelize.DataTypes);

// =======================
// Associations
// =======================

// Organization → Locations
db.Organization.hasMany(db.Location, { foreignKey: "organizationId" });
db.Location.belongsTo(db.Organization, { foreignKey: "organizationId" });

// Organization → Departments
db.Organization.hasMany(db.Department, { foreignKey: "organizationId" });
db.Department.belongsTo(db.Organization, { foreignKey: "organizationId" });

// Location → Departments
db.Location.hasMany(db.Department, { foreignKey: "locationId" });
db.Department.belongsTo(db.Location, { foreignKey: "locationId" });

// Organization → Emergency Contacts
db.Organization.hasMany(db.EmergencyContact, { foreignKey: "organizationId" });
db.EmergencyContact.belongsTo(db.Organization, { foreignKey: "organizationId" });

// Responder Group → Group Members
db.ResponderGroup.hasMany(db.GroupMember, { foreignKey: "groupId" });
db.GroupMember.belongsTo(db.ResponderGroup, { foreignKey: "groupId" });

db.ColorCode.hasMany(db.PrimaryResponder, { foreignKey: 'colorCodeId' });
db.PrimaryResponder.belongsTo(db.ColorCode, { foreignKey: 'colorCodeId' });

db.ColorCode.hasMany(db.SecondaryResponder, { foreignKey: 'colorCodeId' });
db.SecondaryResponder.belongsTo(db.ColorCode, { foreignKey: 'colorCodeId' });

db.ColorCode.hasMany(db.TertiaryResponder, { foreignKey: 'colorCodeId' });
db.TertiaryResponder.belongsTo(db.ColorCode, { foreignKey: 'colorCodeId' });

// Emergency Contact → Group Members
db.EmergencyContact.hasMany(db.GroupMember, {
  foreignKey: "contactId",
  sourceKey: "id",
});
db.GroupMember.belongsTo(db.EmergencyContact, { foreignKey: "contactId" });

// Responder Group → Organization
db.ResponderGroup.belongsTo(db.Organization, { foreignKey: "organizationId" });

module.exports = db;
