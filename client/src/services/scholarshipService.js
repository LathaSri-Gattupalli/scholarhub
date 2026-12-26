import api from "./api";

export const getScholarships = async (params = {}) => {
  const response = await api.get("/scholarships", { params });
  return response.data;
};

export const getScholarshipById = async (id) => {
  const response = await api.get(`/scholarships/${id}`);
  return response.data;
};

export const createScholarship = async (scholarshipData, token) => {
  const response = await api.post(
    "/scholarships",
    scholarshipData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const updateScholarship = async (
  id,
  scholarshipData,
  token
) => {
  const response = await api.put(
    `/scholarships/${id}`,
    scholarshipData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const deleteScholarship = async (id, token) => {
  const response = await api.delete(
    `/scholarships/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};