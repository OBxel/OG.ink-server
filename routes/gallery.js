const express = require("express");
const router = express.Router();
const Artist = require("../models/Artist");
const upload = require("../config/cloudinaryConfig");

router.get("/api/gallery", (req, res) => {
  Artist.find()
    .then((Artistbook) => {
      res.status(200).json(Artistbook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

module.exports = router;
