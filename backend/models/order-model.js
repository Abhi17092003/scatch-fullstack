const mongoose = require("mongoose")


const orderSchema = new mongoose.Schema(
    {
        user:{type:mongoose.Schema.Types.ObjectId, ref:"user", required:true},
        items:[
            {
                product:{type:mongoose.Schema.Types.ObjectId, ref:"product", },
                name:String,
                price:Number,
                quantity:Number,
            }
        ],
        totalAmount:{type:Number, required:true},
        address:{type:String, default:""},
        status:{type:String, default:"pending", enum:["pending", "paid", "shipped", "delivered", "cancelled"]},
        paymentId: String,
    },
    
    {timestamps:true}
)


module.exports = mongoose.model("order", orderSchema)