import axios from "axios";

const API_BASE = "http://localhost:3000/api";

export const fetchDashboardData = (params) => {
  return axios.get(`${API_BASE}/dashboard`, { params });
};
