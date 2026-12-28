const express = require("express");
const router = express.Router({mergeParams : true});

let Listing = require("C:/AirBnb project/models/listings.js");
let wrapAsync = require("../utils/wrapAsync.js");
let expressError = require("../utils/expressError.js");
let Review = require("C:/AirBnb project/models/Review.js");

const {validationReview,isLoggedIn,isReviewAuthor}  = require('../middleware.js');

const reviewController = require('../controllers/review.js')


// /Review Post route
router.post("/",validationReview ,isLoggedIn,wrapAsync(reviewController.createReview));

// Review Delete route
router.delete("/:reviewId" ,isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));

module.exports = router ;