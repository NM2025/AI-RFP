import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h1>AI-Powered RFP Management</h1>
      <p>Manage procurement RFPs, vendors, and proposals.</p>

      <div>
        <Link to="/rfps">
          <button>Create / View RFPs</button>
        </Link>

        <Link to="/vendors" style={{ marginLeft: "10px" }}>
          <button>Manage Vendors</button>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
