const mongoose = require("mongoose")
const userModel = require("../models/user-model")
const orderModel = require("../models/order-model")
const calcTotals = require("../utils/calcTotals")


exports.createOrders = async (req, res, next) =>{
    try {
        const {address} = req.body
        if(!address || !address.trim()) return res.status(400).json({message: "address is required"})

        const user = await userModel.findById(req.user._id).populate("cart.product")
        const items = user.cart.filter((c) => c.product)

        const {total} = calcTotals(items)

        const order = await orderModel.create({
            user: user._id,
            items: items.map((c) => ({
                product: c.product._id,
                name: c.product.name,
                price: c.product.price - c.product.discount,
                quantity: c.quantity,
            })),

            totalAmount: total,
            address: address.trim(),
        })

        user.cart = []
        await user.save()
        res.status(201).json(order)


    } catch (error) {
        next(error)
        
    }
}


/* ---------- MY ORDERS ---------- */

exports.getMyOrders = async (req, res, next) =>{
    try {
        const orders = await orderModel.find({user: req.user._id}).sort({createdAt: -1})
        res.json(orders)
    } catch (error) {
        next(error)
        
    }

}


/* ---------- ALL ORDERS (admin) ---------- */
exports.getAllOrders = async (req, res, next) =>{
    try {
        const allorders = await orderModel.find().populate("user", " fullname email").sort({createdAt: -1})  // sirf naam aur email
        res.json(allorders)
    } catch (error) {
        next(error)
        
    }
}

/* ---------- UPDATE STATUS (admin) ---------- */

exports.updateOrderStatus = async (req, res, next) =>{
    try {
        const {status} = req.body
    const allowed = ["pending", "paid", "shipped", "delivered", "canceled"]
    if(!allowed.includes(status)) 
        return res.status(400).json({message: "invalid status"}) 

    if(!mongoose.isValidObjectId(req.params.id))
        return res.status(400).json({message: "Invalid order id"})

    const order = await orderModel.findByIdAndUpdate(req.params.id, {status}, {new: true})
    if(!order) return res.status(404).json({message:"Order not found!"})
    res.json(order)

    } catch (error) {
        next(error)
        
    }
}


