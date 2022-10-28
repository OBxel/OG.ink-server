
const mongoose = require("mongoose");
const uniqueValidator = require("mongoose-unique-validator");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const secret = require("../config/dbConnection").secret;
const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    id: { type: Number },
    email: {
      type: String,
      lowercase: true,
      required: [true, "can't be blank"],
      match: [/\S+@\S+\.\S+/, "is invalid"],
      index: true,
    },
    role: {type: String, default: "user"},
    password: { type: String, required: true },
    hash: { type: String },
    salt: { type: String },
  },
  { timestamps: true }
);

userSchema.methods.setPassword = function (password) {
  this.salt = crypto.randomBytes(16).toString("hex");
  this.hash = crypto
    .pbkdf2Sync(password, this.salt, 10000, 512, "sha512")
    .toString("hex");
};

userSchema.methods.generateJWT = function () {
  const today = new Date();
  const exp = new Date(today);
  exp.setDate(today.getDate() + 60);

  return jwt.sign(
    {
      id: this._id,
      username: this._username,
      exp: parseInt(exp.getTime() / 1000),
    },
    secret
  );
};

userSchema.methods.toAuthJSON = function () {
  return {
    username: this.username,
    email: this.email,
    token: this.generateJWT(),
  };
};

userSchema.plugin(uniqueValidator, { message: "is already taken." });

const User = mongoose.model("User", userSchema);

module.exports = User;
