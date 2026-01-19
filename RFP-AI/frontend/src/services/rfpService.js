const API_URL = "http://localhost:5001/api/rfps";

export async function createRFP(rawText) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rawText })
  });

  if (!res.ok) {
    throw new Error("Failed to create RFP");
  }

  return res.json();
}
