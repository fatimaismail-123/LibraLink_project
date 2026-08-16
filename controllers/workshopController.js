const workshop = require('../models/workshopSchema');
const libray = require ('../models/librarySchema');

exports.createWorkshop = async (req, res) => {
    try {
        const {
            name,
            description,
            tags,
            date,
            location,
            image,
            capacity,
            price
        } = req.body;
        if (
            !name ||
            !description ||
            !date ||
            !location ||
            !capacity
        ) {
            return res.status(400).json({
                message:
                    "Please provide all required fields."
            });
        }
        let libraryId;
        if (req.library) {
            libraryId = req.library._id;
        }
        else if (
            req.user &&
            req.user.role === "librarian"
        ) {
            libraryId = req.user.library;
        }

        else {
            return res.status(403).json({
                message:
                    "You cannot create workshops."
            });
        }
          if (!libraryId) {
            return res.status(400).json({
                message:
                    "No library is associated with this account."
            });
        }
        const workshop = await Workshop.create({
            name,
            description,
            date,
            location,
            image,
            capacity,
            tags,
            price,
            library: libraryId
        });

        res.status(201).json({
            message:
                "Workshop created successfully.",
            workshop
        });

 } catch (error) {

        res.status(500).json({
            message:
                "Error creating workshop.",
            error: error.message
        });
    }
};

exports.updateWorkshop = async (req, res) => {
    try {
        const workshop =
            await Workshop.findById(
                req.params.id
            );
        if (!workshop) {
            return res.status(404).json({
                message:
                    "Workshop not found."
            });
        }
        const isLibrary =
            req.library &&
            workshop.library.toString() ===
            req.library._id.toString();
        if (!isLibrary) {
            return res.status(403).json({
                message:
                    "You cannot modify this workshop."
            });
        }
        Object.assign(
            workshop,
            req.body
        );
        await workshop.save();
        res.status(200).json({
            message:
                "Workshop updated successfully.",
            workshop
        });
    } catch (error) {
        res.status(500).json({
            message:
                "Error updating workshop.",
            error: error.message
        });
    }
};


exports.deleteWorkshop = async (req, res) => {
    try {
        const workshop =
            await Workshop.findById(
                req.params.id
            );

        if (!workshop) {
            return res.status(404).json({
                message:
                    "Workshop not found."
            });
        }

        const isLibrary =
            req.library &&
            workshop.library.toString() ===
            req.library._id.toString();
        if (!isLibrary) {
            return res.status(403).json({
                message:
                    "You cannot delete this workshop."
            });
        }
        await workshop.deleteOne();

        res.status(200).json({
            message:
                "Workshop deleted successfully."
        });
    } catch (error) {
        res.status(500).json({
            message:
                "Error deleting workshop.",
            error: error.message
        });
    }
};

 exports.getWorkshops = async (req, res) => {
    try {
        const {
            name,
            tags,
            library
        } = req.query;

        const filter = {};
        if (name) {
            filter.name = {
                $regex: name,
                $options: "i"
            };
        }
        if (tags) {
            filter.tags = {
                $regex: tags,
                $options: "i"
            };
        }
        if (library) {
            filter.library = library;
        }
        const workshops =
            await Workshop.find(filter)
                .populate(
                    "library",
                    "name address"
                )
                .sort({
                    date: 1
                });
        res.status(200).json({
            count: workshops.length,
            workshops
        });
    } catch (error) {
        res.status(500).json({
            message:
                "Error getting workshops.",
            error: error.message
        });
    }
};