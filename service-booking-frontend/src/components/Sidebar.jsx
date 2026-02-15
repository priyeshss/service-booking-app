import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = ({ role }) => {
  const { logout } = useAuth();

  return (
    <div style={styles.sidebar}>
      <h3>{role.toUpperCase()}</h3>

{role === "customer" && (
  <>
    <Link to="/customer">Dashboard</Link>
    <Link to="/customer/services">Services</Link>
    <Link to="/customer/bookings">My Bookings</Link>

    <hr style={{ borderColor: "#333" }} />

    <Link to="/customer/apply-provider">
      Become a Provider
    </Link>
  </>
)}



      {role === "provider" && (
        <>
          <Link to="/provider">Dashboard</Link>
          <Link to="/provider/services">Services</Link>
          <Link to="/provider/bookings">Bookings</Link>
        </>
      )}

      {role === "admin" && (
        <>
          <Link to="/admin">Dashboard</Link>
          <Link to="/admin/providers">Providers</Link>
        </>
      )}

      <button onClick={logout}>Logout</button>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "220px",
    background: "#111",
    color: "#fff",
    minHeight: "100vh",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
};

export default Sidebar;
