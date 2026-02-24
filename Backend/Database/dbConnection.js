
const mongoose = require('mongoose');

function dbConnect(){


    mongoose.connect('mongodb://localhost:27017/BCAQuickBite')
.then(function(){
    console.log("mongoDB Database is connected successfully")
} )//success

.catch(function(){
    console.log("Error while connecting with mongodb Database")
}) //error

}


module.exports = dbConnect;

 