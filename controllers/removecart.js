// Importing the getProduct and getProducts functions from the '../models/products' module
const {getProduct} = require('../models/products');
const cart= require('../models/cart');
// Importing required modules
const mongoose = require('mongoose');
const db = require('../config/db');
const jwt = require('jsonwebtoken');
const {getUserIdFromToken}=require('../routes/authtoken');
const {getitem}=require('../models/products');

module.exports.cart = async function(req, res) {
    try {
        const userid = getUserIdFromToken(req, res);
        // Find the cart item with the user's ID
        const items = await cart.find({ userid: userid });
        console.log(items);
        if (items.length > 0) {
            // Loop over each item
            // Get the product IDs
            let productIds = items.map(item => item.products.map(product => product.id));

            let products=[];
            //If productIds is an array, you need to loop over it and call getProduct for each ID
            for(let i in productIds){
                let id=productIds[i];
                let product=await getitem(id);
                products.push(product);
            }
            try {
                // Delete the cart item
                await cart.deleteOne({ userid: userid });
                console.log('Cart item deleted successfully');
                res.redirect('/');
            } catch (err) {
                console.log(err);
                throw new Error('Failed to delete cart item');
            }
        }
        //Render the 'cart' view and pass the 'product' data to it
    } catch (err) {
        console.log(err);
        res.status(500).send('Internal Server Error');
    }
}
