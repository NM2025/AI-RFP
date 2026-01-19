import { useState } from "react";
import { createVendor } from "../../services/VendorService";

const VendorForm = ({ onVendorAdded }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createVendor(formData);
    onVendorAdded();
    setFormData({ name: "", email: "", category: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Vendor</h3>

      <input
        name="name"
        placeholder="Vendor Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
      />

      <button type="submit">Add Vendor</button>
    </form>
  );
};

export default VendorForm;
