const express = require("express");
const bookingsController = require("../controller/bookingController");

const route = express.Router(); // Ensure it is express.Router()

route.get("/getAll", bookingsController.getAllBookings);
route.post("/create", bookingsController.addBooking);
route.delete("/delete/:id", bookingsController.deleteBooking);

module.exports = route;
