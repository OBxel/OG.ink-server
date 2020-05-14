const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const flashSchema = new Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  price: { type: String, required: true },
});

const Flash = mongoose.model("Flash", flashSchema);

module.exports = Flash;
