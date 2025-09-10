import React, { useEffect, useState } from "react";
import { getProfile, updateStudent } from "../api/api";

const StudentDashboard = () => {
  const [profile, setProfile] = useState({ name: "", email: "", course: "" });

  const fetchProfile = async () => {
    const res = await getProfile();
    setProfile(res.data);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateStudent(profile.id, profile);
    alert("Profile updated!");
  };

  return (
    <div style={container}>
      <h2 style={{ textAlign: "center" }}>Student Dashboard</h2>
      <form onSubmit={handleSubmit}>
        <input style={inputStyle} name="name" placeholder="Name" value={profile.name} onChange={handleChange} required />
        <input style={inputStyle} name="email" placeholder="Email" value={profile.email} onChange={handleChange} required />
        <input style={inputStyle} name="course" placeholder="Course" value={profile.course} onChange={handleChange} required />
        <button type="submit" style={buttonStyle}>Update Profile</button>
      </form>
    </div>
  );
};

const container = { maxWidth: "400px", margin: "30px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", background: "#f9f9f9" };
const inputStyle = { width: "100%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "1px solid #ccc" };
const buttonStyle = { width: "100%", padding: "10px", background: "#2ecc71", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" };

export default StudentDashboard;
