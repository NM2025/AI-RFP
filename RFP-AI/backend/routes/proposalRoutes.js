const express = require("express");
const router = express.Router();

const Proposal = require("../models/Proposal");
const RFP = require("../models/RFP");

router.post("/rfps/:rfpId/proposals", async (req, res) => {
  try {
    const { rfpId } = req.params;
    const { vendorId, price, deliveryDays, notes } = req.body;

    if (!vendorId || !price || !deliveryDays) {
      return res.status(400).json({
        error: "vendorId, price, and deliveryDays are required"
      });
    }

    const rfp = await RFP.findById(rfpId);
    if (!rfp) {
      return res.status(404).json({ error: "RFP not found" });
    }

    const proposal = await Proposal.create({
      rfp: rfpId,
      vendor: vendorId,
      price,
      deliveryDays,
      notes
    });

    rfp.proposals.push(proposal._id);
    await rfp.save();

    res.status(201).json({
      message: "Proposal submitted successfully",
      proposal
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
});

router.get("/rfps/:rfpId/proposals", async (req, res) => {
  try {
    const { rfpId } = req.params;

    const proposals = await Proposal.find({ rfp: rfpId })
      .populate("vendor", "name email category")
      .sort({ price: 1 });

    res.json(proposals);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
