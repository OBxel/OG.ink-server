const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const tattooSchema = new Schema({
  name: { type: String, required: true },
  image: { type: String },
  price: { type: String, required: true },
});

const Tattoo = mongoose.model("Tattoo", tattooSchema);

module.exports = Tattoo;
