const mongoose = require("mongoose")

const TrainerSchema = new mongoose.Schema({
   name:String,
   age:Number,
   phone:String,
   email:String,
   gender:String,
   experience:Number
})

const Trainer = mongoose.model("Trainer",TrainerSchema)

module.exports = Trainer