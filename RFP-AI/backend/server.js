require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

const vendorRoutes = require("./routes/vendorRoutes");
const rfpRoutes = require("./routes/rfpRoutes");
const proposalRoutes = require("./routes/proposalRoutes");
app.use("/api", proposalRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/rfps", rfpRoutes);

app.get("/", (req, res) => {
  res.status(200).send("RFP AI Backend is running");
});

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
};

startServer();
