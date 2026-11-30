const User = require("../model/user")
const registerUser = async(req, res) => {
    try {
        const {name, email, password, age} = req.body
        if(!name || !email || !password || !age){
            return res.status(400).json({
                success : false,
                message : "Every field required"
            })
        }
        const existinguser = await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success : false,
                message : "User already exist"
            })
        }
        const data = new User({
            name,
            email,
            password,
            age
        })
        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error
        })
    }
}
module.exports = {registerUser}