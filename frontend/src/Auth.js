// frontend/src/auth.js

// Save token + role
export const login = (token, role) => {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
};

// Logout
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};

// Get token
export const getToken = () => {
  return localStorage.getItem("token");
};

// Get role
export const getRole = () => {
  return localStorage.getItem("role");
};

// Check login status
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};
