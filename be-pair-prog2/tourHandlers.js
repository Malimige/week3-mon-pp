// tourHandlers.js

const Tour = require("./tourLib");

// GET /tours
const getAllTours = (req, res) => {
  res.json(Tour.getAll());
};

// POST /tours
const createTour = (req, res) => {
  const { name, info, image, price } = req.body;
  if (!name || !info || !image || !price) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newTour = Tour.addOne(name, info, image, price);
  res.status(201).json(newTour);
};

// GET /tours/:tourId
const getTourById = (req, res) => {
  const id = req.params.tourId;
  const tour = Tour.findById(id);

  if (!tour) {
    return res.status(404).json({ message: "Tour not found" });
  }

  res.json(tour);
};

// PUT /tours/:tourId
const updateTour = (req, res) => {
  const id = req.params.tourId;
  const updated = Tour.updateOne(id, req.body);

  if (!updated) {
    return res.status(404).json({ message: "Tour not found" });
  }

  res.json(updated);
};

// DELETE /tours/:tourId
const deleteTour = (req, res) => {
  const id = req.params.tourId;
  const deleted = Tour.deleteOne(id);

  if (!deleted) {
    return res.status(404).json({ message: "Tour not found" });
  }

  // Send confirmation message
  res.status(200).json({ message: "Tour deleted" });
};

module.exports = {
  getAllTours,
  getTourById,
  createTour,
  updateTour,
  deleteTour,
};
