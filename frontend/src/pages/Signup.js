import React, { useState, useContext } from "react";
import { signupUser } from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", course: "" });
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await signupUser(form);
      login(res.data.token);
      navigate("/student-dashboard");
    } catch (err) {
      setError(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: "center" }}>Signup</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input style={inputStyle} type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input style={inputStyle} type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input style={inputStyle} type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <input style={inputStyle} type="text" name="course" placeholder="Course" value={form.course} onChange={handleChange} required />
        <button style={buttonStyle} type="submit">Signup</button>
      </form>
    </div>
  );
};

const containerStyle = { maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", background: "#f9f9f9" };
const inputStyle = { width: "100%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "1px solid #ccc" };
const buttonStyle = { width: "100%", padding: "10px", background: "#3498db", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" };

export default Signup;
