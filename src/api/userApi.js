import api from "./axiosConfig";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
};

const userApi = {
  getAll: () => api.get("/hotel/users", { headers: getAuthHeader() }),
  getById: (id) => api.get(`/hotel/users/${id}`, { headers: getAuthHeader() }),
  create: (dto) => api.post("/hotel/users", dto, { headers: getAuthHeader() }),
  update: (id, dto) => api.put(`/hotel/users/${id}`, dto, { headers: getAuthHeader() }),
  delete: (id) => api.delete(`/hotel/users/${id}`, { headers: getAuthHeader() }),
};

export default userApi;
