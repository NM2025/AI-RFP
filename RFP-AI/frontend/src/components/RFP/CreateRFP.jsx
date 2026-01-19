import { useState } from "react";
import { createRFP } from "../../services/rfpService";

function CreateRFP({ onCreate }) {
  const [inputText, setInputText] = useState("");
  const [structuredRFP, setStructuredRFP] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    try {
      setLoading(true);

      const rfp = await createRFP(inputText);

      setStructuredRFP(rfp);

      if (onCreate) {
        onCreate(rfp);
      }
    } catch (err) {
      alert("Failed to generate RFP");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Create RFP</h2>

      <textarea
        placeholder="Describe what you want to procure..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        rows={6}
      />

      <br />

      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate RFP"}
      </button>

      {structuredRFP && (
        <div>
          <h3>Structured RFP Preview</h3>
          <pre>{JSON.stringify(structuredRFP.structuredData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default CreateRFP;
