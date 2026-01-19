import { Link } from "react-router-dom";

function RFPList({ rfps }) {
  return (
    <div>
      <h3>Existing RFPs</h3>

      {rfps.length === 0 && <p>No RFPs created yet.</p>}

      <ul>
        {rfps.map((rfp) => (
          <li key={rfp.id}>
            <Link to={`/rfps/${rfp.id}`}>
              {rfp.title || `RFP ${rfp.id}`}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RFPList;
