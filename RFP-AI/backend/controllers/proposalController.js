const Proposal = require("../models/Proposal");
const RFP = require("../models/RFP");

exports.submitProposal = async (req, res) => {
  try {
    const { rfpId } = req.params;
    const { vendorId, price, deliveryDays, notes } = req.body;

    if (!vendorId || !price || !deliveryDays) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Create proposal
    const proposal = await Proposal.create({
      rfp: rfpId,
      vendor: vendorId,
      price,
      deliveryDays,
      notes
    });

    // Attach proposal to RFP
    await RFP.findByIdAndUpdate(rfpId, {
      $push: { proposals: proposal._id }
    });

    res.status(201).json(proposal);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
