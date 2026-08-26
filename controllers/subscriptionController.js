const Subscription = require ('../models/subscriptionSchema');
const library = require('../models/librarySchema');

exports.subscribe = async (req ,res) => {
    try {
        const { Library_id } = req.body;
    if (!Library_id) return res.status(400).json
    ({ message: "library_id is required" });
    const Library = await Library.findById(Library_id);
    if (!Library) return res.status(404).json
    ({ message: "Library not found" });
    const Subscription = await Subscription.create({
      user_id: req.user.id,
      Library_id,
    });
    res.status(201).json(Subscription);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Already subscribed to this library" });
    }
    res.status(500).json({ message: "Failed to subscribe", error: err.message });
  }
};

exports.unsubscribe = async (req, res) => {
  try {
    const { libraryId } = req.params;
    const result = await Subscription.findOneAndDelete({
      user_id: req.user.id,
      library_id: libraryId,
    });
    if (!result)
     return res.status(404).json({ message: "Subscription not found" });
 
    res.json({ message: "Unsubscribed" });
  } catch (err) {
    res.status(500).json
({ message: "Failed to unsubscribe", error: err.message });
  }
};

exports.getMySubscriptions = async (req, res) => {
  try {
    const Subscription = await Subscription.find({ user_id: req.user.id })
      .populate("library_id", "name location profilePicture about")
      .sort({ createdAt: -1 });
 
    res.json(Subscription);
  } catch (err) {
    res.status(500).json
    ({ message: "Failed to fetch subscriptions", error: err.message });
  }
};

exports.getMySubscribers = async (req, res) => {
  try {
    const subscribers = await Subscription.find({ library_id: req.library.id })
      .populate("user_id", "fullname profilePicture email")
      .sort({ createdAt: -1 });
 
    res.json({ count: subscribers.length, subscribers });
  } catch (err) {
    res.status(500).json
    ({ message: "Failed to fetch subscribers", error: err.message });
  }
};
