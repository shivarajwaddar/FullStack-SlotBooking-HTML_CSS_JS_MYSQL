const express = require("express");
const slotsController = require("../controller/slotController");

const route = express.Router();

route.get("/getAll", slotsController.getAllSlots);
route.patch("/editcount/:id", slotsController.editCount);

module.exports = route;
