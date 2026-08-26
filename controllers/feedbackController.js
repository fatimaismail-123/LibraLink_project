const Feedback = require ('../models/feedbackSchema');
const Book = require ('../models/bookSchema');
const Workshop = require ('../models/workshopSchema');

exports.createFeedback = async (req,res) => {
    try {
    const { bookId, workshopId, rating, comment } = req.body;
    if (!bookId && !workshopId) {
      return res.status(400).json({ message: "book_id or workshop_id is required" });
    }
    if (bookId && workshopId) {
      return res.status(400).json
      ({ message: "Feedback must target either a book or a workshop, not both" });
    }
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "rating must be between 1 and 5" });
    } 
    if (bookId) {
      const book = await Book.findById(bookId);
      if (!book) return res.status(404).json({ message: "Book not found" });
    } else {
      const workshop = await Workshop.findById(workshopId);
      if (!workshop) return res.status(404).json({ message: "Workshop not found" });
    }
    const existing = await Feedback.findOne({
      userId: req.user.id,
      ...(bookId ? { bookId } : { workshopId }),
    });
    if (existingFeedback) {
      return res.status(409).json({ message: "You already left feedback for this item" });
    }
    const feedback = await Feedback.create({
      userId: req.user.id,
      bookId: bookId || undefined,
      workshopId: workshopId || undefined,
      rating,
      comment,
    });
    res.status(201).json(feedback);
  } catch (err) {
    res.status(500).json
   ({ message: "Failed to create feedback", error: err.message });
  }
};

exports.getFeedbackForBook = async (req, res) => {
  try {
    const { bookId } = req.params;
    const feedback = await Feedback.find({ book_id: bookId })
      .populate("user_id", "full_name profile_photo")
      .sort({ createdAt: -1 });
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch feedback", error: err.message });
  }
};  

exports.getFeedbackForWorkshop = async (req, res) => {
  try {
    const { workshopId } = req.params;
    const feedback = await Feedback.find({ workshop_id: workshopId })
      .populate("user_id", "full_name profile_photo")
      .sort({ createdAt: -1 });
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch feedback", error: err.message });
  }
};

exports.deleteFeedback= async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) return res.status(404).json({ message: "Feedback not found" });
    if (feedback.userid.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only delete your own feedback" });
    }
    await feedback.deleteOne();
    res.json({ message: "Feedback deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete feedback", error: err.message });
  }
};
