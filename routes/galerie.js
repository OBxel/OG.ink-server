const express = require("express");
const router = express.Router();

router.get("/api/auth/galerie", (req, res, next) => {
  res.render("/galerie");
});

module.exports = router;
