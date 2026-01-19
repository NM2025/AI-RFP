const axios = require("axios");

const OLLAMA_CHAT_URL = "http://127.0.0.1:11434/api/chat";

exports.parseRFPWithAI = async (text) => {
  try {
    const response = await axios.post(
      OLLAMA_CHAT_URL,
      {
        model: "llama3",
        messages: [
          {
            role: "system",
            content:
              "You are a JSON API. Always return valid JSON only. No explanations."
          },
          {
            role: "user",
            content: `
Extract structured data from this RFP.

Return ONLY valid JSON with this schema:
{
  "summary": string,
  "budget": number,
  "timeline": string,
  "items": [
    { "name": string, "quantity": number, "specs": string }
  ]
}

RFP TEXT:
${text}
`
          }
        ],
        stream: false
      },
      { timeout: 60000 }
    );

    const output = response.data.message.content;

    console.log("RAW AI OUTPUT:\n", output);

    return output;
  } catch (err) {
    console.error("AI SERVICE ERROR:", err.message);
    throw err;
  }
};
