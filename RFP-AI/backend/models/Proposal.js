const mongoose = require("mongoose");

const proposalSchema = new mongoose.Schema(
  {
    rfp: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RFP",
      required: true
    },
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    deliveryDays: {
      type: Number,
      required: true
    },
    notes: {
      type: String
    },
    status: {
      type: String,
      enum: ["SUBMITTED", "SHORTLISTED", "REJECTED"],
      default: "SUBMITTED"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Proposal", proposalSchema);
