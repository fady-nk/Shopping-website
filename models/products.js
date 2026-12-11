// Importing required modules
const mongoose = require('mongoose');
const { MongoClient } = require('mongodb');

// Connection URI for MongoDB
const uri = 'mongodb://127.0.0.1:27017/shopping';

// Defining the product schema using Mongoose
const productSchema = new mongoose.Schema({
    _id:mongoose.Schema.Types.ObjectId,
    name: String,
    price: Number,
    gender: String,
    Brand: String,
    Description: String,
    Specification: String,
    images: Object,
    item: Number
});

// Creating a model based on the product schema
const Product = mongoose.model('Product', productSchema);
module.exports =  Product;

// Function to get a specific product by its ID
async function getProduct(id) {
    const product = await Product.find({ item:id});
    return product;
}
async function getitem(id) {
    const item = await Product.findById(id);
    return item;
}
// Function to get all products
async function getProducts() {
    // Creating a new MongoDB client
    const client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });

    // Connecting to the 'shopping' database
    const db = client.db('shopping');

    // Accessing the 'products' collection
    const products = db.collection('products');

    // Fetching all documents from the 'products' collection
    const result = await products.find().toArray();

    return result;
}

// Exporting the getProduct and getProducts functions
module.exports = {
    getProduct,
    getProducts,
    getitem
};

