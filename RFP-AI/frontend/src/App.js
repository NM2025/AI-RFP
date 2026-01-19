import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Dashboard from "./pages/Dashboard";
import RFPPage from "./pages/RFPPage";
import VendorsPage from "./pages/VendorsPage";
import RFPDetail from "./components/RFP/RFPDetail";

function App() {
  return (
    <Router>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/rfps" element={<RFPPage />} />
          <Route path="/vendors" element={<VendorsPage />} />
          <Route path="/rfps/:id" element={<RFPDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
