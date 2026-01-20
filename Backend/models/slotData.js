const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db-connections");

const slotdata = sequelize.define(
  "slotdata",
  {
    // Add the ID field to match your Workbench table
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true, // Tells Sequelize this is the PK
      autoIncrement: true, // Matches your AI setting in Workbench
      allowNull: false,
    },
    slot_time: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slot_count: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "slotdata",
    timestamps: false,
  },
);

module.exports = slotdata;
