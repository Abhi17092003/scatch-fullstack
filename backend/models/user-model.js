const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullname: {type:String, required:true, minlength: 3 },
    email: {type:String, required:true, unique:true, lowercase:true },
    password: {type:String, required: true},
    role: {type:String, enum:["user", "admin"], default:"user"},
    order:{},
    cart: [
        {
            product:{type: mongoose.Schema.Types.ObjectId, ref:"product" },
            quantity:{type:Number, default:1, min:1},
        },
    ],
    contact: Number,
    image: String,
},
{timestamps:true},

)

module.exports = mongoose.model("user", userSchema)