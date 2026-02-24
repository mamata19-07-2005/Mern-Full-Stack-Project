
    const mongoose = require('mongoose')

    const foodSchema = mongoose.Schema({
        name: String,
        description: String,
        price: Number,
        category: String,
        image: String
    })
const FOODITEM = mongoose.model('fooditem', foodSchema)
  module.exports = FOODITEM