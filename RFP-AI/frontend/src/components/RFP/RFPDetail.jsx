import { useParams } from "react-router-dom";
import ProposalComparison from "../Proposal/ProposalComparison";

function RFPDetail() {
  const { id } = useParams();

  return (
    <div>
      <h2>RFP Details (ID: {id})</h2>

      <h3>Structured RFP</h3>
      <pre>
        {JSON.stringify(
          {
            title: "Office IT Equipment Procurement",
            budget: 50000,
            deliveryDays: 30
          },
          null,
          2
        )}
      </pre>

      <ProposalComparison />
    </div>
  );
}

export default RFPDetail;
