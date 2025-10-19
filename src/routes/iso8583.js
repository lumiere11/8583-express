const express = require("express");
const router = express.Router();
const { processIsoMessage } = require("../services/iso8583Service");

router.post("/", (req, res) => {
  try {
    const raw = req.body.message;
    const response = processIsoMessage(raw);
    res.status(200).send({ response: response.toString("hex") });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
