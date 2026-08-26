const Book = require('../models/bookSchema');
const Library = require('../models/librarySchema');
const bcrypt = require ('bcrypt');
const JWT = require ('jsonwebtoken');

exports.addBook = async (req, res) => {
    try {
        const {
            title,
            authorname,
            ISBN,
            summary,
              category,
        } = req.body;

        if (!title || !ISBN || !category) {
            return res.status(400).json({
                message: "please enter all the information"
            });
        }

        if (!req.library) {
            return res.status(403).json({
                message: "library not found"
            });
        }

        const newBook = await Book.create({
            title,
            authorname,
            ISBN,
            summary,
            category,
            coverimage:req.body.coverimage,
            libraryid: req.library._id
        });

        return res.status(201).json({
            message: "book added successfully!",
            book: newBook
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Error adding book" });
    }
};

//updatebook
exports.updatebook = async (req, res) => {
    try {
        const book = await Book.findById(req.params._id);

        if (!book) {
            return res.status(404).json({ message: "book not found" });
        }

        const islibrary =
            req.library &&
            book.library.toString() === req.library._id.toString();

        if (!islibrary) {
            return res.status(403).json({ message: "you cannot update" });
        }

        const {
            title,
            authorname,
            ISBN,
            summary,
            category,
            coverimage
        } = req.body;

        if (title !== undefined) book.title = title;
        if (authorname !== undefined) book.authorname = authorname;
        if (ISBN !== undefined) book.ISBN = ISBN;
        if (summary !== undefined) book.summary = summary;
        if (category !== undefined) book.category = category;
        if (coverimage !== undefined) book.coverimage = coverimage;

        await book.save();

        return res.status(200).json({
            message: "book updated successfully",
            book
        });
    } catch (err) {
        res.status(500).json({
            message: "Error updating book.",
            error: err.message
        });
    }
};

exports.deletebook = async (req,res) => {
    try{
        const book = await Book.findById(
            req.params.id
        );

        if (!book) {
            return res.status(404).json({
                message: "Book not found."
            });
        }

        const isLibrary =
            req.library &&
            book.library.toString() ===
            req.library._id.toString();


        if (!isLibrary) {
            return res.status(403).json({
                message:
                    "You cannot delete this book."
            });
        }

        await book.deleteOne();

        res.status(200).json({
            message: "Book deleted successfully."
        });

    } catch (error) {

        res.status(500).json({
            message: "Error deleting book.",
            error: error.message
        });
    }
};

exports.getBook = async (req, res) => {
    try {

        const {
            title,
            category,
            library
        } = req.query;

        const filter = {};

        if (title) {
            filter.title = {
                $regex: title,
                $options: "i"
            };
        }

        if (category) {
            filter.category = {
                $regex: category,
                $options: "i"
            };
        }

        if (library) {
            filter.library = library;
        }

        const books = await Book.find(filter)
            .populate(
                "library",
                "name address email"
            );

        res.status(200).json({
            count: books.length,
            books
        });

    } catch (error) {

        res.status(500).json({
            message: "Error getting books.",
            error: error.message
        });
    }
};


