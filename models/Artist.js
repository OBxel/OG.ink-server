const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const artistSchema = new Schema({
  username: { type: String, require: true },
  email: { type: String, require: true },
  password: { type: String, require: true },
  bio: String,
  photo: String,
});

const Artist = mongoose.model("Artist", artistSchema);

module.exports = Artist;
