import { useState } from "react";
import CreateRFP from "../components/RFP/CreateRFP";
import RFPList from "../components/RFP/RFPList";

function RFPPage() {
  const [rfps, setRfps] = useState([]);

  const addRFP = (rfp) => {
    setRfps([...rfps, { ...rfp, id: rfps.length + 1 }]);
  };

  return (
    <div>
      <h2>RFP Management</h2>

      <CreateRFP onCreate={addRFP} />
      <RFPList rfps={rfps} />
    </div>
  );
}

export default RFPPage;
