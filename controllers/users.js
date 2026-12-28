const User = require('../models/user.js');

module.exports.renderSignupForm = (req,res) => {
    res.render("Users/signup.ejs");
};

module.exports.signup = async (req,res) => {
    try{
        let {email ,username ,password} = req.body;
    const newUser = new User({email ,username});
    const registeredUser = await User.register(newUser,password);
    
    req.login(registeredUser ,(err) =>{
        if(err){
            return next(err);
        } 
        req.flash("success","Welcome to Sweet stop");

        let RedirectUrl = res.locals.redirectUrl || "/Listing" ;
        res.redirect(RedirectUrl);
    });
    } catch(e){
        req.flash("error" ,e.message);
        res.redirect("/signup");
    }
};

module.exports.renderLoginForm = (req,res) => {
    res.render("Users/login.ejs")
};

module.exports.login = async (req,res) =>{
        req.flash("success" , "Welcome Back");
        
        let RedirectUrl = res.locals.redirectUrl || "/Listing" ;
        res.redirect(RedirectUrl);
};

module.exports.logout = (req,res,next) =>{
    req.logout((err) =>{
        if(err){
            return next(err);
        }
        req.flash("success" , "Logged Out" );
        res.redirect("/Listing");
    })
};
