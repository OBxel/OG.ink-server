const express = require("express");
const router = express.Router();
const Tattoos = require("../models/Tattoo");
const upload = require("../config/cloudinaryConfig");
const requireAdmin = require("../middleware/requireAdmin");

router.get("/api/tattoos", (req, res) => {
  Tattoos.find()
    .then((Tattoobook) => {
      res.status(200).json(Tattoobook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.get("/api/tattoos/:id", (req, res) => {
  Tattoos.findById(req.params.id)
    .then((Tattoobook) => {
      res.status(200).json(Tattoobook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.post("/api/tattoos", requireAdmin, upload.single("image"), (req, res) => {
  const { name, price } = req.body;
  const newImg = { name, price };

  if (req.file) {
    newImg.image = req.file.secure_url;
  }

  console.log("new image", newImg);
  Tattoos.create(newImg)
    .then((Tattoobook) => {
      console.log("successfully created");
      res.status(201).json(Tattoobook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.patch("/api/tattoos/:id", requireAdmin, (req, res) => {
  Tattoos.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then((Tattoobook) => {
      res.status(200).json(Tattoobook);
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

router.delete("/api/tattoos/:id", requireAdmin, (req, res) => {
  Tattoos.findByIdAndDelete(req.params.id)
    .then((Tattoobook) => {
      if (Tattoobook === null) {
        res.status(404).json({ message: "tattoo not found" });
      } else {
        res.status(204).json(Tattoobook);
      }
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

module.exports = router;
