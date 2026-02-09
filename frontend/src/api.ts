// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:3001/api"
// });

// export const fetchSummary = () => api.get("/summary");
// export const fetchDrivers = () => api.get("/drivers");
// export const fetchRiskFactors = () => api.get("/risk-factors");
// export const fetchRecommendations = () => api.get("/recommendations");
import axios from "axios";

const API_BASE = "http://localhost:3001/api";

export const fetchSummary = () => {
  return axios.get(`${API_BASE}/summary`);
};

export const fetchDrivers = () => {
  return axios.get(`${API_BASE}/drivers`);
};
