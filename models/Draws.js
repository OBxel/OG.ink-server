const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const drawSchema = new Schema({
  name: { type: String, required: true },
  image: { type: String },
  price: { type: String, required: true },
});

const Draws = mongoose.model("Draws", drawSchema);

module.exports = Draws;
