const Reservation = require ('../models/reservationSchema');
const Book = require('../models/bookSchema');
const Workshop = require ('../models/workshopSchema');

exports.createReservation = async (req,res) => {
   try{
    const { itemtype, itemId, pickupdate } = req.body;
 
    if (!["Book", "Workshop"].includes(itemtype)) {
      return res.status(400).json({ 
      message: "itemtype must be 'Book' or 'Workshop'" });
    }
    let item;
    if (itemtype==="book"){
      item = await Book.findById(itemId);

    }else if (itemtype==="workshop"){
      item = await Workshop.findById(itemId);
    }
    if (!itemId) {
      return res.status(404).json
      ({ message: `${itemtype} not found` });
    }
 
    const Reservation = await Reservation.create({
      user_id:req.user._id,
      itemtype,
      itemId,
      pickupdate: itemtype === "Book" ? pickupdate : undefined,
      duedate:req.body.duedate,
      status:"pending"
    });
 
    return res.status(201).json
    ({message:"you made a reservation"});
  } catch (err) {
    return res.status(400).json({
     message: "Server error creating reservation" });
  }
};

//for the user
exports.getMyReservations = async (req, res) => { 
  try {
    const user_id = req.user._id;
    const { status } = req.query;
 
    const filter = { user_id };
    if (status) filter.status = status;
 
    const reservations = await Reservation.find(filter)
      .sort({ createdAt: -1 })
      .populate("item_id"); 
 
    const books = reservations.filter((r) => r.itemtype === "Book");
    const workshops = reservations.filter((r) => r.itemtype === "Workshop");
 
    return res.status(200).json({ books, workshops });
  } catch (err) {
    console.error("getMyReservations error:", err);
    return res.status(500).json({ message: "Server error fetching reservations" });
  }
};

//for the library
exports.getLibraryReservations = async (req, res) => {
  try {
    const library_id = req.user._id; 
    const [bookIds, workshopIds] = await Promise.all([
      Book.find({ library_id }).distinct("_id"),
      Workshop.find({ library_id }).distinct("_id"),
    ]);
 
    const filter = {
      $or: [
        { item_type: "Book", item_id: { $in: bookIds } },
        { item_type: "Workshop", item_id: { $in: workshopIds } },
      ],
    };
    if (req.query.status) filter.status = req.query.status;
 
    return res.status(200).json
    ({message:"reservation has been made"});
  } catch (err) {
    console.error("getLibraryReservations error:", err);
    return res.status(500).json({ message: "Server error fetching library reservations" });
  }
};

exports.acceptReservation = async (req, res) => {
  try {
    const library_id = req.user._id;
    const reservation = await Reservation.findById(req.params.id);
 
    if (!reservation) {
      return res.status(404).json
      ({ message: "Reservation not found" });
    }
    if (reservation.status !== "pending") {
      return res
        .status(400)
        .json({ message: `Reservation is already ${reservation.status}` });
    }
    const item = await getItem(reservation.itemtype, reservation.itemID);
    if (!item) {
      return res.status(404).json({ message: `${reservation.itemtype} not found` });
    }
    if (String(item.library_id) !== String(library_id)) {
      return res.status(403).json({ message: "Not authorized to manage this reservation" });
    }
    reservation.status = "accepted";
    if (reservation.itemtype === "Book") {
      if (req.body.pickupdate) reservation.pickupdate = req.body.pickupdate;
      if (req.body.duedate) reservation.duedate = req.body.duedate;
    }
    await reservation.save();
    await Notification.create({
      recipient_type: "user",
      recipient_id: reservation.user_id,
      recipient_type_model: "User",
      status: "reservation_approved",
      message:
        reservation.itemtype === "Book"
          ? `Your reservation for "${item.name}" was accepted. Come pick it up on ${
              reservation.pickupdate ? new Date(reservation.pickupdate)
              .toLocaleDateString() : "the scheduled date"
            }.`
          : `Your spot in "${item.name}" is confirmed.`,
      itemtype: reservation.item_type,
      itemID: item._id,
      related_reservation_id: reservation._id,
    });
 
    if (reservation.itemtype === "Book" && reservation.duedate) {
      await Notification.create({
        recipient_type: "user",
        recipient_id: reservation.user_id,
        recipient_type_model: "User",
        type: "duedate_reminder",
        message: `Remember to return "${item.name}" by ${new Date(
          reservation.due_date
        ).toLocaleDateString()}.`,
        itemtype: "Book",
        itemID: item._id,
        related_reservation_id: reservation._id,
      });
    }
    return res.status(200).json(reservation);
  } catch (err) {
    console.error("acceptReservation error:", err);
    return res.status(500).json({ message: "Server error accepting reservation" });
  }
};

exports.declineReservation = async (req, res) => {
  try {
    const library_id = req.user._id;
    const reservation = await Reservation.findById(req.params.id);
 
    if (!reservation) {
      return res.status(404).json({ message: "Reservation not found" });
    }
    if (reservation.status !== "pending") {
      return res
        .status(400)
        .json({ message: `Reservation is already ${reservation.status}` });
    }
 
    const item = await getItem(reservation.item_type, reservation.itemID);
    if (!item) {
      return res.status(404).json({ message: `${reservation.itemtype} not found` });
    }
    if (String(item.library_id) !== String(library_id)) {
      return res.status(403).json({ message: "Not authorized to manage this reservation" });
    }
 
    reservation.status = "declined";
    await reservation.save();
 
    await Notification.create({
      recipient_type: "user",
      recipient_id: reservation.user_id,
      recipient_type_model: "User",
      type: "reservation_accepted", 
      message: `Your reservation for "${item.name}" was declined by the library.`,
      item_type: reservation.item_type,
      item_id: item._id,
      related_reservation_id: reservation._id,
    });
    return res.status(200).json(reservation);
  } catch (err) {
    console.error("declineReservation error:", err);
    return res.status(500).json({ message: "Server error declining reservation" });
  }
};

exports.cancelReservation = async (req, res) => {
  try {
    const user_id = req.user._id;
    const reservation = await Reservation.findById(req.params.id);
 
    if (!reservation) {
      return res.status(404).json({ message: "Reservation not found" });
    }
    if (String(reservation.user_id) !== String(user_id)) {
      return res.status(403).json({ message: "Not authorized to cancel this reservation" });
    }
    if (!["pending", "approved"].includes(reservation.status)) {
      return res
        .status(400)
        .json({ message: "This reservation cannot be cancelled" });
    }
     reservation.status = "cancelled";
    await reservation.save();

    return res.status(200).json({
      message: "Reservation cancelled successfully",
      reservation
    });

  } catch (err) {
    console.error("cancelReservation error:", err);
    return res.status(500).json({ message: "Server error cancelling reservation" });
  }
};