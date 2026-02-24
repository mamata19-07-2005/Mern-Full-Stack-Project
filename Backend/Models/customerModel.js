const mongoose = require('mongoose')


const userSchema =   mongoose.Schema({
    fullname : String,
    email : String,
    password : String
})

 const CUSTOMER = mongoose.model("customer",userSchema)


 module.exports =  CUSTOMER