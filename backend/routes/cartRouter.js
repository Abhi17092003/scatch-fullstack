const express = require("express")
const router = express.Router()

const isLoggedIn = require("../middlewares/isLoggedIn")

const {getCart, updateQuantity, removeFromCart, addToCart} = require("../controllers/cartControllers")


router.use(isLoggedIn);               // is router ke saare routes ke liye login zaroori

router.get("/", getCart)
router.post("/", addToCart)
router.patch("/:productId", updateQuantity)
router.delete("/:productId", removeFromCart)

module.exports = router