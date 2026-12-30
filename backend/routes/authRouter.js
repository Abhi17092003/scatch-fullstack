const express = require("express");
const router = express.Router();

const { registerUser, loginUser, logout, getMe } = require("../controllers/authControllers");
const isLoggedIn = require("../middlewares/isLoggedIn");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logout);
router.get("/me", isLoggedIn, getMe);

module.exports = router;