const { Sequelize } = require("sequelize");

// 1. You MUST create an instance and provide your database credentials
const sequelize = new Sequelize("bookingslot", "root", "Shiva@123", {
  host: "localhost",
  dialect: "mysql", // or 'postgres', 'sqlite', etc.
});

async function connectDB() {
  try {
    // 2. Call authenticate on the instance (lowercase 'sequelize')
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
}

connectDB();

// 3. Export the instance so you can use it to define Models later
module.exports = sequelize;
