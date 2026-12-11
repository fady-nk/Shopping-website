// Importing the necessary modules
const jwt = require('jsonwebtoken');
const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const User= require('../models/auth');

app.use(cookieParser());

// Middleware function to check if the user is authenticated
const requireAuth = (req, res, next) => {
    // Checking if a JWT token exists in the cookies
    const token = req.cookies && req.cookies.jwt;
    if (token) {
        // Verifying the JWT token
        jwt.verify(token, 'is secret', (err, decodedToken) => {
            if (err) {
                // If the token is invalid or expired, clear the cookie, set loggedIn to false, and redirect to the login page
                console.log(err.message);
                res.clearCookie('jwt');
                res.locals.loggedIn = false;
                res.redirect('/login');
            } else {
                // If the token is valid, set loggedIn to true and proceed to the next middleware or route handler
                console.log(decodedToken);
                res.locals.loggedIn = true;
                return next();
            }
        });
    } else {
        // If no token exists, redirect to the login page
        res.redirect('/login');
    }
};

// Middleware function to check if the user is authenticated, but does not redirect to the login page
const Auth = (req, res, next) => {
    // Checking if a JWT token exists in the cookies
    const token = req.cookies && req.cookies.jwt;
    
    if (token) {
        // Verifying the JWT token
        jwt.verify(token, 'is secret', (err, decodedToken) => {
            if (err) {
                // If the token is invalid or expired, clear the cookie and set loggedIn to false
                console.log(err.message);
                res.clearCookie('jwt');
                res.locals.loggedIn = false;
            } else {
                // If the token is valid, set loggedIn to true and proceed to the next middleware or route handler
                console.log(decodedToken);
                res.locals.loggedIn = true;
                next();
            }
        });
    } else {
        // If no token exists, set loggedIn to false and proceed to the next middleware or route handler
        res.locals.loggedIn = false;
        next();
    }
};


// Middleware function to decode JWT token and attach user's ID to the request object
function getUserIdFromToken(req, res, next){
  // Get the token from the cookies
  const token = req.cookies && req.cookies.jwt;

  if (token) {
    try {
      // Decode the token
      const decoded = jwt.verify(token, 'is secret');

      // Attach the user's ID to the request object
      userId = decoded.id;
      return(userId);
    } catch (err) {
      console.error(err);
      res.status(401).send({ message: 'Invalid token' });
    }
  }
}


// Exporting the middleware functions for use in other files
module.exports = { requireAuth, Auth,getUserIdFromToken };
