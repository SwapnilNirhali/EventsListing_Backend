const mongoose = require("mongoose");

const SpeakerModel = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  designation: {
    type: String,
    required: true
  },
  profileImage: {
    type: String,   // URL of the image
    required: true
  }
});

const Speaker = mongoose.model("Speaker", SpeakerModel);
module.exports = Speaker;