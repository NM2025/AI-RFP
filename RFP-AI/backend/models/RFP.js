const mongoose = require("mongoose");

const RfpSchema = new mongoose.Schema(
  {
    rawText: { type: String, required: true },

    structuredData: {
      items: Array,
      budget: Number,
    },

    vendors: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vendor",
      },
    ],
    proposals: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Proposal"
      }
    ],

    status: {
      type: String,
      enum: ["DRAFT", "SENT", "RESPONDED", "AWARDED"],
      default: "DRAFT",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("RFP", RfpSchema);
