const mongoose = require("mongoose")

const StudentSchema = new mongoose.Schema({
    name:String,
    phone:String,
    age:Number
})

const Student = mongoose.model("students",StudentSchema)

module.exports = Student