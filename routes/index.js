// Importing the required modules
const express = require('express'); // Express framework for building web applications
const hbs = require('hbs'); // Handlebars templating engine
const app = express(); // Creating an instance of the Express application

app.set('view engine', 'hbs'); // Setting the view engine to Handlebars

var router = express.Router(); // Creating a router instance for defining routes

// Importing the required controllers
const mainController = require('../controllers/main');
const userController = require('../controllers/users');
const { requireAuth } = require('./authtoken');
const { Auth } = require('./authtoken');
const getitemController = require('../controllers/getitem');
const getcartController=require('../controllers/getcart');
const deleteCartController=require('../controllers/removecart');
// Defining the main routes
router.get('/', Auth, mainController.home); // Home route
router.get('/home', Auth, mainController.home); // Home route
router.get('/signup', mainController.signup); // Signup route
router.post('/signup', userController.signuppost); // Signup post route
router.get('/login', mainController.login_get); // Login route
router.post('/login', userController.loginpost); // Login post route
router.get('/about', Auth, mainController.about); // About route
router.get('/shop', requireAuth, getitemController.shop); // Shop route
router.get('/shop-single/:id', requireAuth, getitemController.shop_single); // Shop single route
router.get('/contact', Auth, mainController.contact); // Contact route
router.post('/cart',requireAuth,mainController.cart ); // Cart route
router.get('/cart',requireAuth,getcartController.cart ); // Cart route
router.post('/cart-delete',requireAuth,deleteCartController.cart);
router.get('/profile', requireAuth,mainController.profile); // Store route
module.exports = router; // Exporting the router for use in other files
