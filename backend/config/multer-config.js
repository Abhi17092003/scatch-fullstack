const multer = require("multer")



const upload = multer({
    storage: multer.memoryStorage(),
    limits: {fileSize: 2*1024*1024},
    fileFilter: (req, file, cb)=>
        file.mimetype.startsWith("image/") ? cb(null, true) : cb(new Error("Only images allowed"))
})

module.exports = upload