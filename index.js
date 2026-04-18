
const initializeDatabase = require("./db/db.connect");
const Listing = require("./models/ListingPageSchema.models");
const Speaker = require("./models/speakerSchema.models");
const express = require("express");
const app = express();
app.use(express.json());
require ("dotenv").config();
const cors = require("cors");


initializeDatabase();

app.use(cors());

//Create Speaker 
async function createSpeaker(newSpeaker){
    try {
        const speaker = new Speaker(newSpeaker);
        const saveSpeaker = await speaker.save();
        console.log("New Speaker Data: ", saveSpeaker);
        return saveSpeaker;
    }catch (error){
        throw error;
    }
}

app.post("/speakers", async (req, res)=>{
    try{
        const speakerToBeAdded = req.body;
        const addedSpeaker = await createSpeaker(speakerToBeAdded);
        if(addedSpeaker){
            res.status(200).json({message: "Speaker detail added successfully: ", data: addedSpeaker})
        }
    }catch(error){
        res.status(500).json({error: `Failed to add Speaker due to error.`, error: error.message})
    }
})

//Create listing 
async function createListing(newListing){
    try {
        const listing = new Listing(newListing);
        const saveListing = await listing.save();
        console.log("New Listing Data: ", saveListing);
        return saveListing;
    }catch (error){
        throw error
    }
}

app.post("/listing/", async (req, res)=>{
    try{
        const listingToBeAdded = req.body;
        const addedListing = await createListing(listingToBeAdded);
        if(addedListing){
            res.status(200).json({message: "Listing detail added successfully: ", addedListing})
        }
    }catch(error){
        res.status(500).json({error: `Failed to add Listing due to error.`, error: error.message})
    }
})



//Get all listing records from DB
async function getAllListings(){
    try{
        const filteredListings = await Listing.find().populate("speakers");
        return filteredListings;

    }catch(error){
        console.log(error);
    }
};

app.get("/listings", async(req, res)=>{
    try{

        const listings = await getAllListings();
        if(listings){
             res.status(200).json({message: `Listing details fetched successfully.`,listings});
        }else{
            res.status(400).json({error: `No data returned by db.`});
        }

    }catch(error){
         res.status(404).json({error: `Error occured while connecting with the db`});
    }
})

//Get all speaker records from DB
async function getAllSpeakers(){
    try{
        const filteredSpeakers = await Speaker.find();
        return filteredSpeakers;

    }catch(error){
        console.log(error);
    }
};

app.get("/speakers", async(req, res)=>{
    try{

        const speakers = await getAllSpeakers();
        if(speakers){
             res.status(200).json({message: `Speaker details fetched successfully.`,speakers});
        }else{
            res.status(400).json({error: `No data returned by db.`});
        }

    }catch(error){
         res.status(404).json({error: `Error occured while connecting with the db`});
    }
})

//Get listing by type
async function getListingsByType(type){
    try{
        const filteredListing = await Listing.find({eventType : type});
        return filteredListing;

    }catch(error){
        console.log(error);
    }
};

app.get("/listings/type/:type", async(req, res)=>{
    try{
        const listings = await getListingsByType(req.params.type);
        if(listings){
            res.status(200).json({message: `Listing details fetched successfully.`,listings}); 
        }else{
            res.status(400).json({error: `No data returned by db. Please check the submitted type for listing.`});
        }

    }catch(error){
       res.status(404).json({error: `Error occured while connecting with the db`});  
    }
})

//Update listing by type
async function updateListingsByType(id, type){
    try{
        const filteredListing = await Listing.findByIdAndUpdate(id,  {$set: { eventType: type }}, { returnDocument: "after", runValidators: true});

    if (!filteredListing) {
      throw new Error("Listing not found");
    }
        return filteredListing;

    }catch(error){
       console.error("Error updating listing:", error.message);
    throw error; // better to re-throw
    }
};

app.put("/listings/updateType/:id", async(req, res)=>{
    try{
        const listings = await updateListingsByType(req.params.id, req.body.eventType);
        if(listings){
            res.status(200).json({message: `Listing details fetched successfully.`,listings}); 
        }else{
            res.status(400).json({error: `No data returned by db. Please check the submitted type for listing.`});
        }

    }catch(error){
       res.status(404).json({error: `Error occured while connecting with the db`});  
    }
})

//Get listing by id
async function getListingById(listingId){
    try{
        const filteredListing = await Listing.findById(listingId).populate("speakers");
        return filteredListing;

    }catch(error){
        console.log(error);
         throw error;
    }
};

app.get("/listings/:Id", async(req, res)=>{
    try{
        const listings = await getListingById(req.params.Id);
        if(listings){
            res.status(200).json({message: `Listing details fetched successfully.`,listings}); 
        }else{
            res.status(404).json({error: `No data returned by db. Please check the submitted type for listing.`});
        }

    }catch(error){
       res.status(500).json({error: `Error occured while connecting with the db`});  
    }
})


const PORT = process.env.PORT || 3000
app.listen(PORT, ()=>{
    console.log(`The server is running on port ${PORT}`);
})