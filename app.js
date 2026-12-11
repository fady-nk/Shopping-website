// Importing required modules
const express = require('express');
const hbs = require('hbs');
const app = express();
const path = require('path');
const bodyParser = require('body-parser');
const createError = require('http-errors');
const mongoose = require('mongoose');
require('./config/db');
const cookieParser = require('cookie-parser');

// Set up the views folder for HTML pages
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

// Middleware setup
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());

// Importing routes
const { requireAuth } = require('./routes/authtoken');
const { Auth } = require('./routes/authtoken');
const indexRouter = require('./routes/index');

// Routes setup
app.use('/', indexRouter);
app.use('/home', indexRouter);
app.use('/signup', indexRouter);
app.use('/item', indexRouter);
app.use('/about', indexRouter);
app.use('/login', indexRouter);
app.use('/shop', indexRouter);
app.use('/shop-single:id', indexRouter);
app.use('/cart', indexRouter);
app.use('/store', indexRouter);

// Logout route
app.get('/logout', (req, res) => {
  res.clearCookie('jwt');
  res.redirect('/');
});

// Server setup
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
  throw createError(404);
});

// Error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  console.error(err.stack);
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
