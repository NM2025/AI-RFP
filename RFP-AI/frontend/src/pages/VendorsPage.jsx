import { useEffect, useState } from "react";
import { getVendors } from "../services/VendorService";
import VendorList from "../components/Vendor/VendorList";
import VendorForm from "../components/Vendor/VendorForm";

const VendorsPage = () => {
  const [vendors, setVendors] = useState([]);

  const fetchVendors = async () => {
    const data = await getVendors();
    setVendors(data);
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  return (
    <div>
      <h2>Vendors</h2>

      <VendorForm onVendorAdded={fetchVendors} />
      <VendorList vendors={vendors} />
    </div>
  );
};

export default VendorsPage;
