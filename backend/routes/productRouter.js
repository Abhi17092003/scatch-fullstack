const express = require("express")
const router = express.Router()
const upload = require("../config/multer-config")
const isLoggedIn = require("../middlewares/isLoggedIn")
const allowedRoles = require("../middlewares/allowedRoles")

const {createProduct, getProducts, updateProduct, deleteProduct, getProductById} = require("../controllers/productControllers")

//for public
router.get("/", getProducts)
router.get("/:id", getProductById)

//for admin only:
router.post("/", isLoggedIn, allowedRoles("admin"), upload.single("image"), createProduct)
router.put("/:id", isLoggedIn, allowedRoles("admin"), upload.single("image"), updateProduct)
router.delete("/:id", isLoggedIn, allowedRoles("admin"), deleteProduct)


module.exports = router