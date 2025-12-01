module.exports = (sequelize, DataTypes) => {
  const ResponderGroup = sequelize.define("ResponderGroup", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    organizationId: { type: DataTypes.INTEGER, allowNull: false }
  }, {
    tableName: "responder_groups",
    timestamps: true,
  });

  return ResponderGroup;
};
