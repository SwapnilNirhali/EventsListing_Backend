const mongoose = require("mongoose");
const speakerSchema = require("./speakerSchema.models");
const listingPageSchema = mongoose.Schema({
   eventName :  {
        type : String,
        required : true,
    },
    hoastedBy :{
        type : String,
        required : true,
    },
    imageUrl : {
        type : String,
        required : true,
    },
    Details :{
        type : String,
        required : true,
    },
       dressCode: {
       type : String,
        enum : ['Formal', 'Party Ware', 'Casual', 'Traditional', 'Western', 'Other'],
         required : true,    
    } ,

      ageRestriction: {
        type : String,
        enum : ['18 and above', 'Above 50', 'Above 60 and retired', 'Children ', 'todlers', 'Other'],
         required : true,    
    } ,

    eventTag: {
        type : [String],
         required : true,    
    } ,
    eventType:  {
        type : String,
         required : true,    
    } ,
    eventStart:  {
        type : String,
         required : true,    
    } ,
    eventEnd:  {
        type : String,
         required : true,    
    } ,

    location:  {
        type : String,
         required : true,    
    } ,

    speakers:[{type: mongoose.Schema.Types.ObjectId, 
        ref:"Speaker"}]

},{ timestamps: true });

const Listings = mongoose.model("Listing", listingPageSchema);

module.exports = Listings;