import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = ({ role }) => {
  const { logout, user } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div style={styles.sidebar}>
      {/* User Profile Section */}
      <div style={styles.profileSection}>
        <div style={styles.avatar}>
          {user?.name?.charAt(0).toUpperCase() || "U"}
        </div>
        <div style={styles.userInfo}>
          <div style={styles.userName}>{user?.name || "User"}</div>
          <div style={styles.userEmail}>{user?.email || "user@example.com"}</div>
        </div>
        <div style={styles.roleBadge}>
          {role === "customer" && "👤"}
          {role === "provider" && "🏢"}
          {role === "admin" && "⚙️"}
        </div>
      </div>

      <div style={styles.divider}></div>

      {/* Navigation Links */}
      <div style={styles.navSection}>
        <div style={styles.navLabel}>NAVIGATION</div>

        {role === "customer" && (
          <>
            <Link
              to="/customer"
              style={
                isActive("/customer")
                  ? { ...styles.navLink, ...styles.navLinkActive }
                  : styles.navLink
              }
            >
              <span style={styles.navIcon}>🏠</span>
              <span>Dashboard</span>
            </Link>
            <Link
              to="/customer/services"
              style={
                isActive("/customer/services")
                  ? { ...styles.navLink, ...styles.navLinkActive }
                  : styles.navLink
              }
            >
              <span style={styles.navIcon}>🔍</span>
              <span>Services</span>
            </Link>
            <Link
              to="/customer/bookings"
              style={
                isActive("/customer/bookings")
                  ? { ...styles.navLink, ...styles.navLinkActive }
                  : styles.navLink
              }
            >
              <span style={styles.navIcon}>📅</span>
              <span>My Bookings</span>
            </Link>

            <div style={styles.divider}></div>

            <Link
              to="/customer/apply-provider"
              style={
                isActive("/customer/apply-provider")
                  ? { ...styles.navLink, ...styles.navLinkActive }
                  : styles.navLink
              }
            >
              <span style={styles.navIcon}>🚀</span>
              <span>Become a Provider</span>
            </Link>
          </>
        )}

        {role === "provider" && (
          <>
            <Link
              to="/provider"
              style={
                isActive("/provider")
                  ? { ...styles.navLink, ...styles.navLinkActive }
                  : styles.navLink
              }
            >
              <span style={styles.navIcon}>🏠</span>
              <span>Dashboard</span>
            </Link>
            <Link
              to="/provider/services"
              style={
                isActive("/provider/services")
                  ? { ...styles.navLink, ...styles.navLinkActive }
                  : styles.navLink
              }
            >
              <span style={styles.navIcon}>🛠️</span>
              <span>My Services</span>
            </Link>
            <Link
              to="/provider/bookings"
              style={
                isActive("/provider/bookings")
                  ? { ...styles.navLink, ...styles.navLinkActive }
                  : styles.navLink
              }
            >
              <span style={styles.navIcon}>📋</span>
              <span>Bookings</span>
            </Link>
          </>
        )}

        {role === "admin" && (
          <>
            <Link
              to="/admin"
              style={
                isActive("/admin")
                  ? { ...styles.navLink, ...styles.navLinkActive }
                  : styles.navLink
              }
            >
              <span style={styles.navIcon}>🏠</span>
              <span>Dashboard</span>
            </Link>
            <Link
              to="/admin/providers"
              style={
                isActive("/admin/providers")
                  ? { ...styles.navLink, ...styles.navLinkActive }
                  : styles.navLink
              }
            >
              <span style={styles.navIcon}>👥</span>
              <span>Providers</span>
            </Link>
          </>
        )}
      </div>

      {/* Spacer to push bottom content down */}
      <div style={styles.spacer}></div>

      {/* Developer Section */}
      <div style={styles.developerSection}>
        <div style={styles.developerTitle}>
          <span style={styles.devIcon}>👨‍💻</span>
          Developed by
        </div>
        <div style={styles.developerName}>Priyesh Surti</div>

        <div style={styles.socialLinks}>
          <a
            href="https://www.instagram.com/the_pss_?igsh=eWVhZ2cwaTVyeTJ5"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.socialLink}
            title="Instagram"
          >
            📷
          </a>
          <a
            href="https://www.linkedin.com/in/priyesh-surti-843ba0147"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.socialLink}
            title="LinkedIn"
          >
            💼
          </a>
          <a
            href="https://youtube.com/@the_pss_priyeshsurti?si=bkZkP_iStzYPcPk9"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.socialLink}
            title="YouTube"
          >
            🎥
          </a>
        </div>
      </div>

      <div style={styles.divider}></div>

      {/* Logout Button */}
      <button onClick={logout} style={styles.logoutButton}>
        <span style={styles.logoutIcon}>🚪</span>
        <span>Logout</span>
      </button>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "280px",
    background: "linear-gradient(180deg, #1f2937 0%, #111827 100%)",
    color: "#ffffff",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    boxShadow: "2px 0 10px rgba(0, 0, 0, 0.1)",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  },

  profileSection: {
    padding: "24px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    position: "relative",
  },

  avatar: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    backgroundColor: "#3b82f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    fontWeight: "700",
    color: "#ffffff",
    border: "3px solid rgba(255, 255, 255, 0.2)",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)",
  },

  userInfo: {
    textAlign: "center",
    width: "100%",
  },

  userName: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: "4px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },

  userEmail: {
    fontSize: "12px",
    color: "#9ca3af",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },

  roleBadge: {
    position: "absolute",
    top: "20px",
    right: "20px",
    fontSize: "24px",
  },

  divider: {
    height: "1px",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    margin: "0 20px",
  },

  navSection: {
    padding: "20px 0",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },

  navLabel: {
    fontSize: "11px",
    fontWeight: "600",
    color: "#6b7280",
    letterSpacing: "0.05em",
    padding: "0 20px 8px",
  },

  navLink: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 20px",
    color: "#d1d5db",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.2s",
    borderLeft: "3px solid transparent",
  },

  navLinkActive: {
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    color: "#ffffff",
    borderLeft: "3px solid #3b82f6",
  },

  navIcon: {
    fontSize: "18px",
    width: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  spacer: {
    flex: 1,
  },

  developerSection: {
    padding: "20px",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    textAlign: "center",
  },

  developerTitle: {
    fontSize: "11px",
    color: "#9ca3af",
    marginBottom: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
  },

  devIcon: {
    fontSize: "14px",
  },

  developerName: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: "12px",
  },

  socialLinks: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
  },

  socialLink: {
    width: "36px",
    height: "36px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: "8px",
    textDecoration: "none",
    transition: "all 0.2s",
    border: "1px solid rgba(255, 255, 255, 0.1)",
  },

  logoutButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    margin: "20px",
    padding: "12px 20px",
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    color: "#fca5a5",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },

  logoutIcon: {
    fontSize: "18px",
  },
};

// Add CSS for hover effects
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  a[style*="navLink"]:hover {
    background-color: rgba(59, 130, 246, 0.1) !important;
    color: #ffffff !important;
  }

  a[style*="socialLink"]:hover {
    background-color: #3b82f6 !important;
    border-color: #3b82f6 !important;
    transform: translateY(-2px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
  }

  button[style*="logoutButton"]:hover {
    background-color: rgba(239, 68, 68, 0.25) !important;
    border-color: rgba(239, 68, 68, 0.5) !important;
    transform: translateY(-1px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
  }

  button[style*="logoutButton"]:active {
    transform: translateY(0);
  }
`;
document.head.appendChild(styleSheet);

export default Sidebar;