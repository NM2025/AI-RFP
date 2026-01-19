const express = require("express");
const router = express.Router();

const {
  createRFP,
  getAllRFPs
} = require("../controllers/rfpController");

router.post("/", createRFP);
router.get("/", getAllRFPs);

module.exports = router;
