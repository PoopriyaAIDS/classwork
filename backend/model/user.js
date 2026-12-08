const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        minlength:[3, "Name must contain 3 or more character"]
    } ,

    email: {
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        min:[8,"Password must contain atleast 8 char"]

    },
    age: {
        type:Number,
        required:true,
        min:[18,"Age must be greater than 18"]
    },
    role: {
        type: String,
        default: "user"
    },
    profilePhotoKey:{
        type: String,
        default: null
    }

})
module.exports = mongoose.model("User", userSchema);