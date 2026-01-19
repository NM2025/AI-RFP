import API from "./api";

export const getVendors = async () => {
  const response = await API.get("/vendors");
  return response.data;
};

export const createVendor = async (vendorData) => {
  const response = await API.post("/vendors", vendorData);
  return response.data;
};