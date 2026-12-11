// Importing the required modules
const mongoose = require('mongoose');
const connectdb = require('../config/db');
const express = require('express');
const app = express();

// Defining the user schema using mongoose
const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
  email: { type: String, required: true },
});

// Creating a User model using the user schema
const User = mongoose.model('User', userSchema);

// Exporting the User model to be used in other files
module.exports = User;
