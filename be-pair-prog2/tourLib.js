// tourLib.js

let tours = [];
let currentId = 1;

// Add one tour
function addOne(name, info, image, price) {
  const newTour = {
    id: currentId++,
    name,
    info,
    image,
    price,
  };
  tours.push(newTour);
  return newTour;
}

// Get all tours
function getAll() {
  return tours;
}

// Find tour by ID
function findById(id) {
  return tours.find((t) => t.id === Number(id));
}

// Update tour
function updateOne(id, data) {
  const tour = tours.find((t) => t.id === Number(id));
  if (!tour) return null;

  tour.name = data.name ?? tour.name;
  tour.info = data.info ?? tour.info;
  tour.image = data.image ?? tour.image;
  tour.price = data.price ?? tour.price;

  return tour;
}

// Delete tour
function deleteOne(id) {
  const index = tours.findIndex((t) => t.id === Number(id));
  if (index === -1) return false;

  tours.splice(index, 1);
  return true;
}

module.exports = {
  addOne,
  getAll,
  findById,
  updateOne,
  deleteOne,
};

// Test code
if (require.main === module) {
  let result = addOne("7 Days Tour", "Join us for the Best of Helsinki!", "https://www.course-api.com/images/tours/tour-x.jpeg", "1,495");
  console.log(result);
  console.log("getAll called:", getAll());
  console.log("findById called:", findById(1));
  
  // Test update
  const updated = updateOne(1, { name: "Updated Tour Name", price: "2,000" });
  console.log("updateOne called:", updated);
  
  // Test findById after update
  console.log("findById after update:", findById(1));
  
  // Test delete
  const deleted = deleteOne(1);
  console.log("deleteOne called:", deleted);
  console.log("getAll after delete:", getAll());
}