const Listing = require('../models/listings.js') 

// Index Route
module.exports.index = async (req,res) => {
    const AllListing = await Listing.find({});
    res.render("Listing/index.ejs",{AllListing});
};

// Delete Route
module.exports.destroyListing = async (req,res) => {
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success" , "Listing Deleted Successfully");
    res.redirect("/Listing");
};


// Create Route
module.exports.renderFormForNewListing = async (req,res) => {
    res.render("Listing/create.ejs");
};

module.exports.createNewListing = async (req,res,next) => {
    let url = req.file.path;
    let filename = req.file.filename;

    const values = req.body.Listing;
    const Listingvalue = new Listing(values);
    Listingvalue.owner = req.user._id;
    Listingvalue.image = {url, filename} ;
    await Listingvalue.save();
    req.flash("success" , "New Listing Created Successfully");
    res.redirect("/Listing");
};


// Update Route
module.exports.renderFormForUpdatingListing = async (req,res) => {
    let {id} = req.params;
    const details = await Listing.findById(id);
        if(!details){
        req.flash("error" , "Listing you are looking for does not exist");
        return res.redirect("/Listing")
    }
    let OrignalImageUrl = details.image.url;
    OrignalImageUrl = OrignalImageUrl.replace("/upload","/upload/w_250");
    res.render("Listing/update.ejs",{details ,OrignalImageUrl});
};

module.exports.updateListing = async (req,res) => {
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id ,{...req.body.Listing});

    if(typeof req.file != "undefined"){
      let url = req.file.path;
      let filename = req.file.filename;
      listing.image = {url, filename} ;
      await listing.save();
    }

    req.flash("success" , "Listing Updated Successfully");
    res.redirect(`/Listing/${id}`)
};


// Show Route
module.exports.showListing = async (req,res) => {
    let {id} = req.params;
    const details = await Listing.findById(id).populate({path :"reviews" ,populate :{path : "author"},}).populate("owner");
    if(!details){
        req.flash("error" , "Listing you are looking for does not exist");
        return res.redirect("/Listing")
    }
    
    res.render("Listing/show.ejs",{details});
};