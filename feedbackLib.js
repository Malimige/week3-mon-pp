// feedbackLib.js
let feedbacks = [];
let idCounter = 1;

function addOne(sender, message, rating) {
  const newFeedback = {
    id: idCounter++,
    sender,
    message,
    rating,
  };
  feedbacks.push(newFeedback);
  return newFeedback;
}

function getAll() {
  return feedbacks;
}

function findById(id) {
  return feedbacks.find((fb) => fb.id === id);
}

function updateById(id, newData) {
  const feedback = findById(id);
  if (!feedback) return null;
  Object.assign(feedback, newData);
  return feedback;
}

function deleteById(id) {
  const index = feedbacks.findIndex((fb) => fb.id === id);
  if (index === -1) return null;
  return feedbacks.splice(index, 1)[0];
}

// Test functions if this file is run directly
if (require.main === module) {
  console.log(addOne("John Smith", "Great session!", 5));
  console.log(getAll());
  console.log(findById(1));
  console.log(updateById(1, { rating: 4 }));
  console.log(deleteById(1));
}

module.exports = { addOne, getAll, findById, updateById, deleteById };
