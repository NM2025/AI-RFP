const RFP = require("../models/RFP");
const { parseRFPWithAI } = require("../services/aiService");

exports.createRFP = async (req, res) => {
  try {
    const { title, rawText } = req.body;

    if (!rawText) {
      return res.status(400).json({ message: "rawText is required" });
    }

    const aiResult = await parseRFPWithAI(rawText);
    let parsedData;

    try {
      parsedData = JSON.parse(aiResult);
    } catch (err) {
      console.warn("JSON parse failed, attempting repair...");
    
      try {
        parsedData = JSON.parse(
          aiResult.trim().endsWith("}") ? aiResult : aiResult + "}"
        );
      } catch {
        console.error("FINAL PARSE FAILED. AI OUTPUT:", aiResult);
        parsedData = { items: [] };
      }
    }
    

    const rfp = await RFP.create({
      title,
      rawText,
      structuredData: parsedData,
    });

    res.status(201).json(rfp);
  } catch (error) {
    console.error("RFP CONTROLLER ERROR:", error.message);
    res.status(500).json({ message: "AI parsing failed" });
  }
};

exports.getAllRFPs = async (req, res) => {
  const rfps = await RFP.find();
  res.json(rfps);
};
