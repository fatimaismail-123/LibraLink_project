const Notification = require ('../models/notificationSchema');


const typeModelMap = { user: "User", library: "Library" };

exports.createNotification = async ({
  recipientType,
  recipientId,
  type,
  message,
  itemtype,
  itemId,
}) => {
  if (!["User", "Library"].includes(recipientType)) {
    throw new Error("recipient_type must be 'user' or 'library'");
  }
 
  return Notification.create({
    recipientType,
    recipientId,
    recipientType_model: typeModelMap[recipientType],
    type,
    message,
    itemtype,
    itemId,
    
  });
};


exports.getMyNotifications = async (req, res) => {
  try {
    const actor = getActor(req);
    const { is_read, page = 1, limit = 20 } = req.query;
    const filter = {
      recipient_type: actor.type,
      recipient_id: actor.id,
    };
    if (is_read !== undefined) filter.is_read = is_read === "true";
 
    const notifications = await Notification.find(filter)
      .populate("itemId")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
 
    const total = await Notification.countDocuments(filter);
 
    res.json({ notifications, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    res.status(500).json
    ({ message: "Failed to fetch notifications", error: err.message });
  }
};