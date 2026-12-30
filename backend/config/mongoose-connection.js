const mongoose = require('mongoose')

mongoose
    .connect(process.env.MONGO_URI)
    .then(()=> console.log("MongoDB connected"))
    .catch((err)=>{
        console.error("MongoDB conntection error", err.message)
        process.exit(1) // DB ke bina server chalane ka fayda nahi
    })


module.exports = mongoose.connection