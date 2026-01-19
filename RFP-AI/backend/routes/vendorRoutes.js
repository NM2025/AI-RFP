const express = require("express");
const Vendor = require("../models/Vendor");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const vendor = await Vendor.create(req.body);
    res.status(201).json(vendor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  const vendors = await Vendor.find();
  res.json(vendors);
});

module.exports = router;
