import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={{ background: "#34495e", color: "#fff", padding: "10px 20px", display: "flex", justifyContent: "space-between" }}>
      <h2>MERN Intern</h2>
      <div>
        <Link to="/" style={{ color: "#fff", marginRight: "15px", textDecoration: "none" }}>Home</Link>
        {user ? (
          <button onClick={logout} style={buttonStyle}>Logout</button>
        ) : (
          <>
            <Link to="/login" style={{ color: "#fff", marginRight: "10px" }}>Login</Link>
            <Link to="/signup" style={{ color: "#fff" }}>Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const buttonStyle = {
  padding: "5px 10px",
  background: "#e74c3c",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  color: "#fff",
};

export default Navbar;
