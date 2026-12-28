const express = require("express");
const router = express.Router();


let Listing = require("C:/AirBnb project/models/listings.js");
let wrapAsync = require("../utils/wrapAsync.js");
let expressError = require("../utils/expressError.js");
let {listingSchema ,reviewSchema} = require("../Schema.js");

const {isLoggedIn ,isOwner,validationListing} = require("../middleware.js");
const listingController = require('../controllers/listing.js');

const multer  = require('multer');
const {storage} =require('../cloudConfig.js');
const upload = multer({ storage });


// Listing Routes
// Index route
router.get("/",wrapAsync(listingController.index));

// Deleteing Route
router.delete("/:id" ,isLoggedIn ,isOwner ,wrapAsync(listingController.destroyListing));

// Button action for creating new Listing
router.get("/new" , isLoggedIn ,wrapAsync(listingController.renderFormForNewListing));

//Create route
 router.post("/",isLoggedIn,upload.single("Listing[image]"),validationListing ,wrapAsync(listingController.createNewListing));


// for updating data
router.get("/:id/update" ,isLoggedIn ,isOwner,wrapAsync(listingController.renderFormForUpdatingListing));

// Updating Listing
router.put("/:id",isLoggedIn,upload.single("Listing[image]"),validationListing ,isOwner,wrapAsync(listingController.updateListing));

// Show route
router.get("/:id" ,wrapAsync(listingController.showListing));

module.exports = router ;