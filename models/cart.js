// Importing required modules
const mongoose = require('mongoose');
const { MongoClient } = require('mongodb');
const { JSONCookie, JSONCookies } = require('cookie-parser');
const { JsonWebTokenError } = require('jsonwebtoken');
require('../config/db'); 


// Define the cart schema and model
const CartSchema = new mongoose.Schema({
    userid:String,
    products: [
      {
        id: String,
        item: Number,
        name: String,
        price: Number
      }
    ],
    active: {
      type: Boolean,
      default: true
    },
    modifiedOn: {
      type: Date,
      default: Date.now
    }
  });
  
  const Cart = mongoose.model("Cart", CartSchema);
  // Exporting the User model to be used in other files
module.exports = Cart;