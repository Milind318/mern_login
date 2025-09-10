import React, { useEffect, useState } from "react";
import { getStudents, addStudent, updateStudent, deleteStudent } from "../api/api";

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", course: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateStudent(editingId, form);
      setEditingId(null);
    } else {
      await addStudent(form);
    }
    setForm({ name: "", email: "", course: "" });
    fetchStudents();
  };

  const handleEdit = (student) => {
    setForm(student);
    setEditingId(student.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await deleteStudent(id);
      fetchStudents();
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "30px auto" }}>
      <h2 style={{ textAlign: "center" }}>Admin Dashboard</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input style={inputStyle} name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input style={inputStyle} name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input style={inputStyle} name="course" placeholder="Course" value={form.course} onChange={handleChange} required />
        <button type="submit" style={buttonStyle}>{editingId ? "Update" : "Add"}</button>
      </form>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Enrollment Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>{new Date(s.enrollment_date).toLocaleDateString()}</td>
              <td>
                <button style={editBtn} onClick={() => handleEdit(s)}>Edit</button>
                <button style={deleteBtn} onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const inputStyle = { flex: 1, padding: "10px", borderRadius: "5px", border: "1px solid #ccc" };
const buttonStyle = { padding: "10px 15px", border: "none", borderRadius: "5px", background: "#3498db", color: "#fff", cursor: "pointer" };
const editBtn = { marginRight: "5px", padding: "5px 10px", background: "#f39c12", border: "none", borderRadius: "5px", color: "#fff", cursor: "pointer" };
const deleteBtn = { padding: "5px 10px", background: "#e74c3c", border: "none", borderRadius: "5px", color: "#fff", cursor: "pointer" };
const tableStyle = { width: "100%", borderCollapse: "collapse" };

export default AdminDashboard;
