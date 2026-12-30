const mongoose = require("mongoose")
const userModel = require("../models/user-model")
const productModel = require("../models/product-model")
const calcTotals = require("../utils/calcTotals")


/* ---------- GET CART ---------- */
exports.getCart = async (req, res, next) => {
    try {
        let user = await userModel.findById(req.user._id).populate("cart.product")
        const iteams = user.cart.filter((c) => c.product)
        res.json({ iteams, ...calcTotals(iteams) })

    } catch (error) {
        next(error)

    }
}


/* ---------- Add to CART ---------- */

exports.addToCart = async (req, res, next) => {
    try {
        const { productId } = req.body
        if (!mongoose.isValidObjectId(productId))
            return res.status(400).json({ message: "Invalid product Id!" })

        const product = await productModel.findById(productId)
        if (!product) return res.status(404).json({ message: "Product not found!" })

        const user = await userModel.findById(req.user._id)
        const item = user.cart.find((c) => c.product.toString() === productId)

        if (item) item.quantity += 1
        else user.cart.push({ product: productId, quantity: 1 })

        await user.save()
        res.json({ message: "added to cart" })


    } catch (error) {
        next(error)

    }
}




/* ---------- Remove from CART ---------- */


exports.removeFromCart = async (req, res, next) => {
    try {
        const user = await userModel.findById(req.user._id)
        user.cart = user.cart.filter((c) => c.product.toString() !== req.params.productId)
        await user.save()
        res.json({ mesaage: "Remove From cart" })
    } catch (error) {
        next(error)

    }
}


/* ---------- UPDATE QUANTITY ---------- */

exports.updateQuantity = async (req, res, next) => {
    try {
        const quantity = Number(req.body.quantity)
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10)
            return res.status(400).json({ message: "Quantity must be b/w 1 to 10" })

        const user = await userModel.findById(req.user._id)
        /*
        
        console.log("User ID:", user._id.toString());
        
        console.log(
            "Cart Product IDs:",
            user.cart.map((c) => c.product.toString())
        );
        
        console.log("Requested Product ID:", req.params.productId);
        
        */

        const item = user.cart.find((c) => c.product.toString() === req.params.productId)
        if (!item) return res.status(404).json({ message: "Item is not in cart" })





        item.quantity = quantity
        await user.save()
        res.json({ message: "Quantity updated" })

    } catch (error) {
        next(error)

    }
}