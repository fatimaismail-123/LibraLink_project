const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const reservationSchema = new mongoose.Schema({
    user_id:{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    itemtype:{
        type: String,
        enum:["book", "workshop"],
        required: true,
    },
    itemID:{
        type: Schema.Types.ObjectId,
        required: true,
        refPath: function() {
            if(this.itemtype === "book"){
                return "Book";
            }else if(this.itemtype === "workshop"){
                return "Workshop";
            }
        },
    },
    status:{
        type: String,
        enum:["pending", "approved", "declined"],
        default: "pending",
    },
    pickupdate:{
    type: Date,
    default:"",
    required:true,
   },
   duedate:{
    type: Date,
    default:"",
    requierd : true,
   },


},
{timestamps: true}
);
    
const Reservation = mongoose.model('Reservation', reservationSchema);
module.exports = Reservation;