require('dotenv').config()     // sabse upar, taaki .env sabse pehle load ho


const express = require('express')

const cors = require('cors')
const helmet = require('helmet')
const cookieParser = require('cookie-parser')

require("./config/mongoose-connection")   // import hote hi DB connect ho jayega


const app = express()

app.use(helmet())
app.use(cors({origin :process.env.CLIENT_URL, Credential :true}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())



//all routes:
const productRouter = require("./routes/productRouter")
const cartRouter = require("./routes/cartRouter")
const orderRouter = require("./routes/orderRouter")
const authRouter = require("./routes/authRouter");

app.use("/api/auth", authRouter)
app.use("/api/products", productRouter)
app.use("/api/cart", cartRouter)
app.use("/api/orders", orderRouter)




/*

// global error handler (hamesha sabse last me)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

*/


app.get("/api/health", (req, res) =>{
    res.json({status: "ok"})
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`Server is running on Port : ${PORT}`))