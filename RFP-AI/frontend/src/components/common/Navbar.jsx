import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#f5f5f5" }}>
      <Link to="/" style={{ marginRight: "15px" }}>Dashboard</Link>
      <Link to="/rfps" style={{ marginRight: "15px" }}>RFPs</Link>
      <Link to="/vendors">Vendors</Link>
    </nav>
  );
}

export default Navbar;
