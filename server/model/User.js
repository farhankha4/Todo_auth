const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    email:{type:true, required:true, unique:true},
    password:{type:true, required:true}
})

module.exports = mongoose.model("User", userSchema)