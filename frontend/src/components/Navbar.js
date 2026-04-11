import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 40px",
      backgroundColor: "#111725",
      color: "white"
    }}>
      
      {/* Logo */}
      <h2 style={{ margin: 0 }}>Fort Saga</h2>

      {/* Links */}
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link to="/forts" style={{ color: "white", textDecoration: "none" }}>
          Forts
        </Link>

        <Link to="/trip" style={{ color: "white", textDecoration: "none" }}>
          Trip Planner
        </Link>

        <Link to="/feed" style={{ color: "white", textDecoration: "none" }}>
          Saga Feed
        </Link>
      </div>

      {/* Button */}
      <button style={{
        padding: "8px 16px",
        borderRadius: "5px",
        border: "none",
        backgroundColor: "#ff9800",
        color: "white",
        cursor: "pointer"
      }}>
        Sign In
      </button>

    </div>
  );
}

export default Navbar;