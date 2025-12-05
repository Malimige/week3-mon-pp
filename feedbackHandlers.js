let feedbacks = []; // in-memory storage
let idCounter = 1;

// Get all feedbacks
export const getAllFeedbacks = (req, res) => {
  res.json(feedbacks);
};

// Create feedback
export const createFeedback = (req, res) => {
  const { sender, message, rating } = req.body;

  const newFeedback = {
    id: idCounter++,
    sender,
    message,
    rating
  };

  feedbacks.push(newFeedback);
  res.status(201).json(newFeedback);
};

// Get feedback by ID
export const getFeedbackById = (req, res) => {
  const { feedbackId } = req.params;
  const feedback = feedbacks.find((fb) => fb.id == feedbackId);

  if (!feedback) {
    return res.status(404).json({ message: "Feedback not found" });
  }

  res.json(feedback);
};

// Update feedback
export const updateFeedback = (req, res) => {
  const { feedbackId } = req.params;
  const { sender, message, rating } = req.body;

  const feedback = feedbacks.find((fb) => fb.id == feedbackId);

  if (!feedback) {
    return res.status(404).json({ message: "Feedback not found" });
  }

  feedback.sender = sender;
  feedback.message = message;
  feedback.rating = rating;

  res.json(feedback);
};

// Delete feedback
export const deleteFeedback = (req, res) => {
  const { feedbackId } = req.params;

  feedbacks = feedbacks.filter((fb) => fb.id != feedbackId);

  res.status(204).send();
};
