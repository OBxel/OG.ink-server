const express = require("express");
const router = express.Router();
const Flashs = require("../models/Flash");
const upload = require("../config/cloudinaryConfig");
const requireAdmin = require("../middleware/requireAdmin");

router.get("/api/flashs", (req, res) => {
  Flashs.find()
    .then((Flashbook) => {
      res.status(200).json(Flashbook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.get("/api/flashs/:id", (req, res) => {
  Flashs.findById(req.params.id)
    .then((Flashbook) => {
      res.status(200).json(Flashbook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.post("/api/flashs", requireAdmin, upload.single("image"), (req, res) => {
  const { name, price } = req.body;
  const newImg = { name, price };

  if (req.file) {
    newImg.image = req.file.secure_url;
  }
  Flashs.create(newImg)
    .then((Flashbook) => {
      res.status(201).json(Flashbook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.patch("/api/flashs/:id", requireAdmin, (req, res) => {
  Flashs.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then((Flashbook) => {
      res.status(200).json(Flashbook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.delete("/api/flashs/:id", requireAdmin, (req, res) => {
  Flashs.findByIdAndDelete(req.params.id)
    .then((Flashbook) => {
      if (Flashbook === null) {
        res.status(404).json({ message: "flash not found" });
      } else {
        res.status(204).json(Flashbook);
      }
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

module.exports = router;
