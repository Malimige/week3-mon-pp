// app.js

const express = require("express");
const app = express();

const {
  getAllTours,
  getTourById,
  createTour,
  updateTour,
  deleteTour,
} = require("./tourHandlers");

// Middleware to parse JSON
app.use(express.json());

// ROUTES
app.get("/tours", getAllTours);
app.post("/tours", createTour);
app.get("/tours/:tourId", getTourById);
app.put("/tours/:tourId", updateTour);
app.delete("/tours/:tourId", deleteTour);

// Start the server
const port = 4000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
