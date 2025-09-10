import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Auth
export const loginUser = (data) => API.post("/auth/login", data);
export const signupUser = (data) => API.post("/auth/signup", data);
export const getProfile = () =>
  API.get("/auth/profile", {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });

// Student CRUD (Admin)
export const getStudents = () =>
  API.get("/students", {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
export const addStudent = (data) =>
  API.post("/students", data, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
export const updateStudent = (id, data) =>
  API.put(`/students/${id}`, data, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
export const deleteStudent = (id) =>
  API.delete(`/students/${id}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
