const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const parseRFPWithAI = async (rfpText) => {
  const response = await client.responses.create({
    model: "gpt-4o-mini",
    input: `
You are an AI assistant that extracts structured data from RFP text.

Extract:
- items (name, quantity, specs)
- budget
- deliveryTimelineDays
- paymentTerms
- warranty

Return ONLY valid JSON.

RFP Text:
${rfpText}
    `,
  });

  return response.output_text;
};

module.exports = { parseRFPWithAI };
