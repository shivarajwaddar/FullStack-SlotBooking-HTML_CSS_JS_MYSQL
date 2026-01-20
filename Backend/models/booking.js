const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db-connections");
const { all } = require("../routes/slotsRoute");

const bookings = sequelize.define("bookings", {
  // Add the ID field to match your Workbench table
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true, // Tells Sequelize this is the PK
    autoIncrement: true, // Matches your AI setting in Workbench
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  slot_time: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  slot_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  link: {
    type: DataTypes.STRING,
  },
});

module.exports = bookings;
