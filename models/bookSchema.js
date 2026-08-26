const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const bycrypt = require('bcrypt');
const { trim } = require('validator');

const bookSchema = new mongoose.Schema({
    libraryid:[{
        type: Schema.Types.ObjectId,
        ref: 'Library',
        required:true,
    }],

    title:{
        type:String,
        required:true,
        trim:true,
    },

    authorname:{
        type:String,
   },

ISBN:{
    type: String,
    required:[true, "ISBN is required"],
},

summary:{
    type:String,
    default:"",
},

category:{
    type:String,
    enum:["Arts & Recreation",
          "Science",
          "Technology",
          "Literature",
          "History & Geography",
          "Religion",
          "Philosophy & Psychology",
          "Social Sciences",
          "Language",
          "Kids"],
    required:true,
},
coverimage:{
    type:String,
    default:"",
},
},
{timestamps:true}
);

const Book = mongoose.model('Book', bookSchema);
module.exports = Book;

