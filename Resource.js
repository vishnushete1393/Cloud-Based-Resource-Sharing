const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  title: String,
  fileUrl: String,
  uploadedBy: String
});

module.exports = mongoose.model("Resource", resourceSchema);