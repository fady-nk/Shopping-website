// Importing required modules and files
const User = require('../models/auth'); // Importing User model from '../models/auth'
require('../config/db'); // Importing database configuration
const getUser = require('../models/auth'); // Importing getUser function from '../models/auth'
const bcrypt = require('bcrypt'); // Importing bcrypt module for password hashing
const crypto = require('crypto'); // Importing crypto module for cryptographic functions
const jwt = require('jsonwebtoken'); // Importing jsonwebtoken module for token generation
const createuser = require('../models/auth'); // Importing createuser function from '../models/auth'

// Setting the maximum age for the token
const maxAge = 3 * 24 * 60 * 60;

// Function to create a token with the provided user id
const createToken = (id) => {
    return jwt.sign({ id }, 'is secret', {
        expiresIn: maxAge
    });
};

// Function to handle user signup
module.exports.signuppost = async function (req, res) {
    const username = req.body.username;
    const password = req.body.password;
    const email = req.body.email;

    // Checking if the user already exists
    const existingUser = User.find({ username: username })
    if (existingUser && existingUser.username === username) {
        return res.send("User already exists");
    }

    try {
        const saltRounds = 10;
        const salt = bcrypt.genSaltSync(saltRounds);
        const hash = bcrypt.hashSync(password, salt);

        // Creating a new User object with the provided details
        const user = new User({
            username: username,
            password: hash,
            email: email
        });

        // Saving the user to the database
        await user.save();

        // Creating a token for the user
        const token = createToken(user._id);
        // Setting the token as a cookie with httpOnly flag and expiration time
        res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 })

        // Redirecting to the login page
        res.redirect('/login');
    } catch (err) {
        console.error(err);
        res.send("Error creating user");
    }
};

// Function to handle user login
module.exports.loginpost = function (req, res) {
    const username = req.body.username;
    const password = req.body.password;

    // Checking if the username and password are provided
    if (!username || !password) {
        return res.send('Please enter all fields');
    } else {
        // Finding the user with the provided username
        User.find({ username: username })
            .then(data => {
                if (data.length > 0) {
                    const hashedpass = data[0].password;

                    // Comparing the provided password with the hashed password
                    bcrypt.compare(password, hashedpass, (err, result) => {
                        if (err) {
                            console.log(err);
                            res.send("Error occurred");
                        } else if (result) {
                            // Creating a token for the user

                            const token = createToken(data[0]._id);

                            // Setting the token as a cookie with httpOnly, sameSite, and secure flags
                            res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000, sameSite: 'none', secure: true });

                            // Redirecting to the home page
                            res.redirect('/home');
                        } else {
                            res.send("Incorrect username or password");
                        }
                    });
                } else {
                    res.send("Incorrect username or password")
                }
            })
    }
}