const Slotdata = require("../models/slotData");

const getAllSlots = async (req, res) => {
  try {
    const slots = await Slotdata.findAll();
    if (!slots) {
      res.status(400).json("no slots available");
    }

    res.status(200).json(slots);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};

const editCount = async (req, res) => {
  try {
    const { id } = req.params;
    const { action } = req.body;
    const slot = await Slotdata.findByPk(id);
    if (!slot) {
      // Use return here to stop the function if the slot is missing
      return res.status(404).json({ message: `Slot with id ${id} not found` });
    }

    // increase the count
    // In slotController.js
    if (action === "increase") {
      slot.slot_count += 1;
    } else {
      if (slot.slot_count > 0) {
        slot.slot_count -= 1;
      } else {
        return res.status(400).json({ message: "No slots remaining" });
      }
    }

    // IMPORTANT: You must await the save operation
    await slot.save();
    res.status(200).json(slot);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};

module.exports = {
  getAllSlots,
  editCount,
};
