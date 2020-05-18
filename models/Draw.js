const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const drawSchema = new Schema({
  username: { type: String, required: true },
  image: { type: String },
  price: { type: String, required: true },
});

const Draw = mongoose.model("Draw", drawSchema);

module.exports = Draw;
