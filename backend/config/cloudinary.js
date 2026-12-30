const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// multer ke buffer ko Cloudinary pe bhejne ka helper
exports.uploadBuffer = (buffer) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: "scatch" }, (err, result) => (err ? reject(err) : resolve(result)))
      .end(buffer);
  });

exports.cloudinary = cloudinary;