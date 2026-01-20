const express = require("express");
const cors = require("cors"); // Import cors
const db = require("./utils/db-connections");
const slotsRoute = require("./routes/slotsRoute");
const bookingRoute = require("./routes/bookingsRoute");
const app = express();

app.use(express.json());
app.use(cors());

app.use("/slots", slotsRoute);
app.use("/bookings", bookingRoute);

app.get("/", (req, res) => {
  res.send("welcome to homepage");
});

db.sync({ force: false })
  .then(() => {
    app.listen(3000, () => {
      console.log("server is listening on port 3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });
