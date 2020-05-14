const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const artistSchema = new Schema({
  username: { type: String, require: true },
  email: { type: String, require: true },
  password: { type: String, require: true },
  bio: String,
  image: String,
  book: {tatooImg: String, auth: String, description: String},
});

const Artist = mongoose.model("Artist", artistSchema);

module.exports = Artist;
