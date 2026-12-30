require("dotenv").config();                       // .env padhne ke liye sabse upar

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");                 // bcryptjs install kiya ho to yahan "bcryptjs" likho
const userModel = require("./models/user-model");

const seedAdmin = async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, MONGO_URI } = process.env;

  // .env me values na ho to saaf message do, crash mat hone do
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error("ADMIN_NAME, ADMIN_EMAIL aur ADMIN_PASSWORD .env me daalo");
    process.exit(1);
  }
  if (ADMIN_PASSWORD.length < 6) {
    console.error("ADMIN_PASSWORD kam se kam 6 characters ka rakho");
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);            // DB se connect

    const email = ADMIN_EMAIL.toLowerCase().trim();
    const exists = await userModel.findOne({ email });

    if (exists) {
      console.log("Is email ka user pehle se hai:", email);
      if (exists.role !== "admin") {
        console.log("Par uska role 'admin' nahi hai. Compass me role badal do ya doosra email use karo.");
      }
    } else {
      const hash = await bcrypt.hash(ADMIN_PASSWORD, 10);   // password hash karke save
      await userModel.create({
        fullname: ADMIN_NAME,
        email,
        password: hash,
        role: "admin",
      });
      console.log("Admin created:", email);
    }
  } catch (err) {
    console.error("Seed error:", err.message);
  } finally {
    await mongoose.disconnect();                  // kaam khatam, connection band
  }
};

seedAdmin();