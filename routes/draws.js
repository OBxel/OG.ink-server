const express = require("express");
const router = express.Router();
const Draw = require("../models/Draw");
const upload = require("../config/cloudinaryConfig");

router.get("/api/draws", (req, res) => {
  Draw.find()
    .then((Drawbook) => {
      res.status(200).json(Drawbook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.get("/api/draws/:id", (req, res) => {
  Draw.findById(req.params.id)
    .then((Drawbook) => {
      res.status(200).json(Drawbook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.post("/api/draws", upload.single("image"), (req, res) => {
  const { name, price } = req.body;
  const newImg = { name, price };

  if (req.file) {
    newImg.image = req.file.secure_url;
  }
  Draw.create(newImg)
    .then((Drawbook) => {
      res.status(201).json(Drawbook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.patch("/api/draws/:id", (req, res) => {
  Draw.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then((Drawbook) => {
      res.status(200).json(Drawbook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.delete("/api/draws/:id", (req, res) => {
  Draw.findByIdAndDelete(req.params.id)
    .then((Drawbook) => {
      if (Drawbook === null) {
        res.status(404).json({ message: "draw not found" });
      } else {
        res.status(204).json(Drawbook);
      }
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

module.exports = router;
