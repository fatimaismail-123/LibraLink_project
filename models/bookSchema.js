const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const bycrypt = require('bcryptjs');
const { trim } = require('validator');

const bookSchema = new mongoose.Schema({
    libraryid:[{
        type: Schema.Types.ObjectId,
        ref: 'Library',
        requierd:true,
    }],

    name:{
        type:String,
        requierd:true,
        trim:true,
    },

    authorname:{
        type:String,
   },

ISBN:{
    type: String,
    requierd:[true, "ISBN is requierd"],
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
    requierd:true,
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

