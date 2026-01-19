const mongoose = require("mongoose");

const VendorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    category: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vendor", VendorSchema);
