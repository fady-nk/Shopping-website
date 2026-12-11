const mongoose = require('mongoose');

const uri = 'mongodb://127.0.0.1:27017/shopping';

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true})  


  .then(()=>{
    console.log("DB connected successfully")
  }).catch(error => console.log(`Error connecting to database: ${error}`));

