const subscription = require ('../models/subscriptionSchema');
const library = require('../models/librarySchema');

exports.subscribe = async (req ,res) => {
    try {
        const { library_id } = req.body;
    if (!library_id) return res.status(400).json
    ({ message: "library_id is required" });
    const library = await Library.findById(library_id);
    if (!library) return res.status(404).json
    ({ message: "Library not found" });
    const subscription = await Subscription.create({
      user_id: req.user.id,
      library_id,
    });
    res.status(201).json(subscription);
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
    const subscriptions = await Subscription.find({ user_id: req.user.id })
      .populate("library_id", "name location profilePicture about")
      .sort({ createdAt: -1 });
 
    res.json(subscriptions);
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
