const router = require("express").Router();
const Resource = require("../models/Resource");
const auth = require("../middleware/authMiddleware");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET
});

const storage = multer.memoryStorage();
const upload = multer({storage});

router.post("/upload", auth, upload.single("file"), async (req,res)=>{
  const result = await cloudinary.uploader.upload_stream(
    {resource_type:"auto"},
    async (error, result)=>{
      const resource = new Resource({
        title:req.body.title,
        fileUrl:result.secure_url,
        uploadedBy:req.user.id
      });
      await resource.save();
      res.json(resource);
    }
  ).end(req.file.buffer);
});

router.get("/", async(req,res)=>{
  const data = await Resource.find();
  res.json(data);
});

module.exports = router;