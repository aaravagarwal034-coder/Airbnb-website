const express = require("express");
const router = express.Router({mergeParams : true});
const User = require('../models/user.js');
const wrapAsync = require('../utils/wrapAsync.js')
const passport = require('passport');
const {saveRedirectUlr} = require('../middleware.js')

const userController = require('../controllers/users');

router.get("/signup" ,userController.renderSignupForm)

router.post("/signup" ,saveRedirectUlr,wrapAsync(userController.signup));


router.get("/login" , userController.renderLoginForm);

router.post("/login" ,saveRedirectUlr,passport.authenticate("local",
    {failureRedirect : "/login" , failureFlash : true})
    ,userController.login);

router.get("/logout" , userController.logout)

module.exports = router