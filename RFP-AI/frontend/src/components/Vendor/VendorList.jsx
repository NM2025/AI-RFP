const VendorList = ({ vendors }) => {
  return (
    <div>
      <h3>Vendor List</h3>

      <ul>
        {vendors.map((vendor) => (
          <li key={vendor._id}>
            <strong>{vendor.name}</strong> — {vendor.email} ({vendor.category})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default VendorList;
