const express = require("express");
const router = express.Router();
const multer = require("multer");

// configure multer for file upload
const upload = multer({ dest: "uploads/" });

router.post("/submit", upload.single("dbFile"), (req, res) => {
  const { query, mode } = req.body;

  if (!query || !mode) {
    return res.status(400).json({ msg: "Query and mode are required" });
  }

  return res.json({
    message: "Received query and file",
    file: req.file,
    query,
    mode,
  });
});

module.exports = router;
