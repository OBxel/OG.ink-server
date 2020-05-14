const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const goodiesSchema = new Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  price: { type: String, required: true },
});

const Goodies = mongoose.model("Goodies", goodiesSchema);

module.exports = Goodies;
