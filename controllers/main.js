// Importing the required modules and files
const User = require('../models/auth'); // Importing the User model from the '../models/auth' file
const jwt = require('jsonwebtoken'); // Importing the jsonwebtoken module
const mongoose = require('mongoose'); // Importing the mongoose module
const db = require('../config/db'); // Importing the db configuration file
const createCart = require('../models/cart');//import cart model 
const {getUserIdFromToken}=require('../routes/authtoken')
require('../config/db'); 
const cookieParser=require('cookie-parser')
// Exporting a function named 'home' that handles the home route
module.exports.home = function (req, res) {
    res.render('index', { title: 'Shopping' }); // Rendering the 'index' view with the title 'Shopping'
}
module.exports.profile=function (req, res) {
    res.render('profile', { title: 'My Account' }); // Rendering the 'index' view with the title 'Shopping'
}

// Exporting a function named 'signup' that handles the signup route
module.exports.signup = function (req, res) {
    res.render('signup', { title: 'Create Account', custom: "stylesheets/auth.css" }); // Rendering the 'signup' view with the title 'Create Account' and custom stylesheet 'stylesheets/auth.css'
}


// Exporting a function named 'about' that handles the about route
module.exports.about = function (req, res) {
    res.render('about', { title: 'About US' }); // Rendering the 'about' view with the title 'About US'
}

// Exporting a function named 'login_get' that handles the login route
module.exports.login_get = function (req, res) {
    console.log(req.body); // Logging the request body to the console
    res.render('login', { title: 'login', custom: "stylesheets/auth.css" }); // Rendering the 'login' view with the title 'login' and custom stylesheet 'stylesheets/auth.css'
}

// Exporting a function named 'contact' that handles the contact route
module.exports.contact = function (req, res) {
    res.render('contact', { title: 'Contact Us' }); // Rendering the 'contact' view with the title 'Contact Us'
}
module.exports.cart = async function (req, res) {
    // get the item id from the request and add it to the cart

    const {id,item, name, price } = req.body;
    console.log(id,item, name, price);
    try {
            const userid=getUserIdFromToken(req,res);
            //check if the user have the same item
            const cart = await createCart.findOne({ userid: userid, products: { $elemMatch: { id: id } } });
            if (cart) {
                // User have the same item in cart
                return res.redirect(`shop-single/${item}`);
            } else {
                // No cart for user, create new cart
                const newCart = new createCart({
                    userid: userid,
                    products: [{ id, item, name, price }]
                });
                await newCart.save();
                // Return the new cart
                return res.redirect(`shop-single/${item}`);
            }
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Error adding item to cart' });
        }
};      
