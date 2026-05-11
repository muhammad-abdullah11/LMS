const multer = require("multer");
const { Readable } = require("stream");
const cloudinary = require("cloudinary").v2;
require("dotenv").config();

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

const storage = multer.memoryStorage();
const uploadCloud = multer({ storage });

const uploadMiddleware = async (req, res, next) => {
  if (!req.file) {
    req.uploadInfo = null;
    return next();
  }

  try {
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "lms", resource_type: "auto" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      Readable.from(req.file.buffer).pipe(stream);
    });

    req.uploadInfo = {
      width: result.width,
      height: result.height,
      size: req.file.size, 
      url: result.secure_url,
      filename: result.original_filename + "." + result.format
    };

    next();
  } catch (err) {
    console.log(err.message)
    res.status(500).json({ error: "Cloudinary upload failed: " + err.message });
  }
};

module.exports = {
  uploadCloud,
  uploadMiddleware,
};
