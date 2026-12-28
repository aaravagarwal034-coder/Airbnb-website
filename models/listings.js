const mongoose = require('mongoose') ;
const Schema = mongoose.Schema ;
const Review = require("./Review.js");

let ListingSchema  = new Schema ({
    title :{
        type : String,
        required : true
    },
    description : String ,
    image : {
        filename :{
            type : String,
            default : "Listing image"
        },
        url :{
            type :String,
            default : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRECKvr14ZPn8Pkw9He9HQl-OWlZcR8CjFg1bu6VgAqWZ1fsAY3oPJBYX1w&s=10",
            set: (v) => v=== "" ? "default link" : v ,
        },
    },
    price : Number ,
    location : String ,
    country : String,
    reviews : [
        {
            type : Schema.Types.ObjectId,
            ref : "Review"
        }
    ] ,
    owner : {
        type : Schema.Types.ObjectId,
        ref : "User"
    }
})

ListingSchema.post("findOneAndDelete" , async(listing) => {
    if(listing){
        await Review.deleteMany({_id :{$in : listing.reviews}});
    }
});


let ListingModel = mongoose.model ("Listing",ListingSchema);
module.exports = ListingModel ;