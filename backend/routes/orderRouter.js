const express = require("express")
const router = express.Router()
const isLoggedIn = require("../middlewares/isLoggedIn")
const allowedRoles = require("../middlewares/allowedRoles")
const {createOrders, updateOrderStatus, getMyOrders, getAllOrders} = require("../controllers/orderControllers")

router.use(isLoggedIn)
router.post("/", createOrders )

router.get("/my", getMyOrders)

router.get("/", allowedRoles("admin"), getAllOrders)

router.patch("/:id/status", allowedRoles("admin"), updateOrderStatus)


module.exports = router