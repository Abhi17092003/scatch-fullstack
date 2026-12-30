const mongoose = require('mongoose')

const productSchema = new mongoose.Schema(
    {
        name:{type:String, required:true},
        price:{type:Number, min:0, default:true},
        description:{type:String, default:""},
        discount:{type:Number, min:0},
        image:{type:String, required:true},
        imagePublicId:{type:String},
        category:{type:String, default:"general"},
        stock:{type:Number, default:0, min:0},
        bgcolor:String,
        panelcolor:String,
        textcolor:String,

    }
)


module.exports = mongoose.model("product", productSchema)