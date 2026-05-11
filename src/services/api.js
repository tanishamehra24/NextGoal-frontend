import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;

export const login = (data) => API.post("/auth/login", data);
export const register = (data) => API.post("/auth/register", data);
export const getGoals = () => API.get("/goals");
export const createGoal = (newGoal) => API.post("/goals", newGoal);
export const getNextGoal = () => API.get(`/goals/next?t=${Date.now()}`);
export const updateGoalStatus = (id, status) =>
  API.patch(`/goals/${id}`, {status});
export const getSingleGoal = (id) => API.get(`/goals/${id}`);
export const updateGoal = (id, data) => API.patch(`goals/${id}`, data);
export const deleteGoal = (id) => API.delete(`/goals/${id}`);
