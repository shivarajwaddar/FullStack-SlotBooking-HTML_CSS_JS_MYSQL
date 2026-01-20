const Bookings = require("../models/booking");

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Bookings.findAll();
    if (!bookings) {
      res.status(400).json("No Bookings available");
    }
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};

const addBooking = async (req, res) => {
  try {
    const { name, email, slot_time, slot_id, link } = req.body;
    const booking = await Bookings.create({
      name,
      email,
      slot_time,
      slot_id,
      link,
    });

    res.status(200).json(booking);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};

const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Bookings.findByPk(id);

    if (!booking) {
      return res.status(404).json("No Booking available");
    }

    await booking.destroy(); // YOU NEEDED THIS LINE TO ACTUALLY DELETE
    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};

module.exports = {
  getAllBookings,
  deleteBooking,
  addBooking,
};
