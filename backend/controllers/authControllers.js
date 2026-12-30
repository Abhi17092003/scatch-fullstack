const bcrypt = require("bcrypt");
const userModel = require("../models/user-model");
const { generateToken } = require("../utils/generateToken");

// Cookie settings (login, register, logout teeno me same chahiye)
const cookieOptions = {
  httpOnly: true,                                            // JS se cookie padhi nahi ja sakti (XSS se bachav)
  secure: process.env.NODE_ENV === "production",             // production me sirf HTTPS
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,                           // 7 din
};

exports.registerUser = async (req, res, next) => {
  try {
    const { fullname, email, password } = req.body;      // role yahan se kabhi mat lena

    if (!fullname || !email || !password)
      return res.status(400).json({ message: "All fields are required" });
    if (password.length < 6)
      return res.status(400).json({ message: "Password must be at least 6 characters" });

    const existing = await userModel.findOne({ email: email.toLowerCase() });
    if (existing)
      return res.status(409).json({ message: "Account already exists, please login" });

    const hash = await bcrypt.hash(password, 10);          // salt + hash, ek line me
    const user = await userModel.create({ fullname, email, password: hash });

    res
      .cookie("token", generateToken(user), cookieOptions)
      .status(201)
      .json({ user: { id: user._id, fullname: user.fullname, email: user.email, role: user.role } });
  } catch (err) {
    next(err);                                             // global error handler sambhalega
  }
};

exports.loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const user = await userModel.findOne({ email: email.toLowerCase() });
    const ok = user && (await bcrypt.compare(password, user.password));

    // email galat ho ya password, message ek hi (attacker ko hint nahi milta)
    if (!ok) return res.status(401).json({ message: "Invalid email or password" });

    res
      .cookie("token", generateToken(user), cookieOptions)
      .json({ user: { id: user._id, fullname: user.fullname, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
};

exports.logout = (req, res) => {
  // maxAge ke bina same options se cookie clear hoti hai
  res.clearCookie("token", { ...cookieOptions, maxAge: undefined });
  res.json({ message: "Logged out successfully" });
};

exports.getMe = (req, res) => {
  // isLoggedIn middleware ne req.user already set kar diya hai
  res.json({ user: req.user });
};