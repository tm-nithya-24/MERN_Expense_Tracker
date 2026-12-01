import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" }
});

export const getExpenses = async () => (await api.get("/expenses")).data;
export const createExpense = async (payload) => (await api.post("/expenses", payload)).data;
export const updateExpense = async (id, payload) => (await api.put(`/expenses/${id}`, payload)).data;
export const deleteExpense = async (id) => (await api.delete(`/expenses/${id}`)).data;

export const getErrorMessage = (error) =>
  error.response?.data?.message || error.message || "Something went wrong. Please try again.";
