const jwt = require("jsonwebtoken")
const userModel = require("../models/user-model")



module.exports = async(req, res, next) =>{
    try {
        const token = req.cookies.token
        if(!token) return res.status(401).json({message: "You need to login first!"})
        const decode = jwt.verify(token, process.env.JWT_KEY)   // galat ya expire token pe error throw karta hai
        const user = await userModel.findById(decode.id).select("-password")

        if(!user) return res.status(401).json({message:"User not found"})
        req.user = user
        next()
    } catch (error) {
        return res.status(401).json({message:"Invalid or expaired token"})
        
    }
}