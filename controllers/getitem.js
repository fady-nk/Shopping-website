// Importing the getProduct and getProducts functions from the '../models/products' module
const {getProduct} = require('../models/products');
const {getProducts} = require('../models/products');

// Importing required modules
const mongoose = require('mongoose');
const db = require('../config/db');
const jwt = require('jsonwebtoken');

// Controller function to render a single shop item
module.exports.shop_single = async function(req, res) {
    try {
        // Extracting the 'id' parameter from the request URL
        const item = req.params.id;
        
        // Calling the getProduct function with the extracted 'id' to get the corresponding product
        const product = await getProduct(item);
        
        // Rendering the 'shop-single' view and passing the 'product' data to it
        res.render('shop-single',{ product:product} );
    } catch (err) {
        console.log(err);
        res.status(500).send('Internal Server Error');
    }
}

// Controller function to render the shop page
module.exports.shop = async function(req, res) {
    try {
        // Calling the getProducts function to get all the products
        const product = await getProducts();
       
        // Rendering the 'shop' view and passing the 'product' data to it
        res.render('shop',{ product:product});
    } catch (err) {
        console.log(err);
        res.status(500).send('Internal Server Error');
    }
}

