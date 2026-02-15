import { useEffect, useState } from "react";
import api from "../../api/axios";

const AdminProviders = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("pending");

  const fetchProviders = async () => {
    setLoading(true);
    try {
      const url =
        view === "pending"
          ? "/admin/providers/pending"
          : "/admin/providers/approved";

      const res = await api.get(url);
      setProviders(res.data.data ?? res.data);
    } catch (err) {
      console.error("Error fetching providers", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, [view]);

  const approveProvider = async (id) => {
    if (!window.confirm("Are you sure you want to approve this provider?")) return;

    try {
      await api.post(`/admin/providers/${id}/approve`);
      setProviders((prev) => prev.filter((p) => p.id !== id));
      alert("Provider approved successfully");
    } catch (err) {
      alert("Failed to approve provider");
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Provider Management</h1>
          <p style={styles.subtitle}>Review and manage service providers</p>
        </div>
        <div style={styles.stats}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{providers.length}</div>
            <div style={styles.statLabel}>{view === "pending" ? "Pending" : "Approved"}</div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={styles.tabsContainer}>
        <button
          onClick={() => setView("pending")}
          style={view === "pending" ? styles.tabActive : styles.tab}
        >
          <span style={styles.tabIcon}>⏳</span>
          Pending Approval
        </button>
        <button
          onClick={() => setView("approved")}
          style={view === "approved" ? styles.tabActive : styles.tab}
        >
          <span style={styles.tabIcon}>✓</span>
          Approved Providers
        </button>
      </div>

      {/* CONTENT */}
      <div style={styles.contentCard}>
        {loading ? (
          <div style={styles.loadingContainer}>
            <div style={styles.spinner}></div>
            <p style={styles.loadingText}>Loading providers...</p>
          </div>
        ) : providers.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>
              {view === "pending" ? "🎉" : "👥"}
            </div>
            <h3 style={styles.emptyTitle}>
              {view === "pending" ? "No pending providers" : "No approved providers yet"}
            </h3>
            <p style={styles.emptyText}>
              {view === "pending"
                ? "All provider applications have been reviewed"
                : "Approved providers will appear here"}
            </p>
          </div>
        ) : (
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeaderRow}>
                  <th style={styles.tableHeader}>Provider Name</th>
                  <th style={styles.tableHeader}>Email Address</th>
                  <th style={styles.tableHeader}>Registration Date</th>
                  <th style={styles.tableHeader}>Status</th>
                  <th style={styles.tableHeader}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {providers.map((p, index) => (
                  <tr
                    key={p.id}
                    style={index % 2 === 0 ? styles.tableRow : styles.tableRowAlt}
                  >
                    <td style={styles.tableCell}>
                      <div style={styles.providerInfo}>
                        <div style={styles.avatar}>
                          {p.user?.name?.charAt(0).toUpperCase() || "P"}
                        </div>
                        <div>
                          <div style={styles.providerName}>{p.user?.name || "N/A"}</div>
                        </div>
                      </div>
                    </td>
                    <td style={styles.tableCell}>
                      <div style={styles.email}>{p.user?.email || "N/A"}</div>
                    </td>
                    <td style={styles.tableCell}>
                      <div style={styles.date}>
                        {p.created_at
                          ? new Date(p.created_at).toLocaleDateString("en-IN", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })
                          : "N/A"}
                      </div>
                    </td>
                    <td style={styles.tableCell}>
                      {view === "pending" ? (
                        <span style={styles.statusPending}>
                          <span style={styles.statusDotPending}></span>
                          Pending Review
                        </span>
                      ) : (
                        <span style={styles.statusApproved}>
                          <span style={styles.statusDotApproved}></span>
                          Approved
                        </span>
                      )}
                    </td>
                    <td style={styles.tableCell}>
                      {view === "pending" ? (
                        <button
                          onClick={() => approveProvider(p.id)}
                          style={styles.approveButton}
                        >
                          ✓ Approve
                        </button>
                      ) : (
                        <span style={styles.approvedText}>Active</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

/* Styles */
const styles = {
  container: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    backgroundColor: "#f5f7fa",
    minHeight: "100vh",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "32px",
    flexWrap: "wrap",
    gap: "20px",
  },

  title: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#1a202c",
    margin: "0 0 8px 0",
  },

  subtitle: {
    fontSize: "16px",
    color: "#718096",
    margin: 0,
  },

  stats: {
    display: "flex",
    gap: "16px",
  },

  statCard: {
    backgroundColor: "#ffffff",
    padding: "20px 32px",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
  },

  statValue: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#3b82f6",
    marginBottom: "4px",
  },

  statLabel: {
    fontSize: "14px",
    color: "#6b7280",
    fontWeight: "500",
  },

  tabsContainer: {
    display: "flex",
    gap: "8px",
    marginBottom: "24px",
    backgroundColor: "#ffffff",
    padding: "8px",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },

  tab: {
    flex: 1,
    padding: "12px 24px",
    fontSize: "15px",
    fontWeight: "500",
    color: "#6b7280",
    backgroundColor: "transparent",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },

  tabActive: {
    flex: 1,
    padding: "12px 24px",
    fontSize: "15px",
    fontWeight: "600",
    color: "#ffffff",
    backgroundColor: "#3b82f6",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    boxShadow: "0 4px 6px rgba(59, 130, 246, 0.2)",
  },

  tabIcon: {
    fontSize: "18px",
  },

  contentCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "32px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)",
    minHeight: "400px",
  },

  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "80px 20px",
  },

  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid #e5e7eb",
    borderTop: "4px solid #3b82f6",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },

  loadingText: {
    marginTop: "16px",
    color: "#6b7280",
    fontSize: "15px",
  },

  emptyState: {
    textAlign: "center",
    padding: "80px 20px",
  },

  emptyIcon: {
    fontSize: "72px",
    marginBottom: "20px",
  },

  emptyTitle: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#374151",
    margin: "0 0 12px 0",
  },

  emptyText: {
    fontSize: "16px",
    color: "#6b7280",
    margin: 0,
  },

  tableContainer: {
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  tableHeaderRow: {
    borderBottom: "2px solid #e5e7eb",
  },

  tableHeader: {
    padding: "12px 16px",
    textAlign: "left",
    fontSize: "13px",
    fontWeight: "600",
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },

  tableRow: {
    borderBottom: "1px solid #f3f4f6",
    transition: "background-color 0.2s",
  },

  tableRowAlt: {
    backgroundColor: "#f9fafb",
    borderBottom: "1px solid #f3f4f6",
    transition: "background-color 0.2s",
  },

  tableCell: {
    padding: "16px",
    fontSize: "14px",
    color: "#374151",
  },

  providerInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#3b82f6",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    fontWeight: "600",
  },

  providerName: {
    fontWeight: "600",
    color: "#1f2937",
    fontSize: "15px",
  },

  email: {
    color: "#6b7280",
    fontSize: "14px",
  },

  date: {
    color: "#6b7280",
    fontSize: "14px",
  },

  statusPending: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "4px 12px",
    backgroundColor: "#fef3c7",
    color: "#92400e",
    borderRadius: "12px",
    fontSize: "13px",
    fontWeight: "500",
  },

  statusApproved: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "4px 12px",
    backgroundColor: "#d1fae5",
    color: "#065f46",
    borderRadius: "12px",
    fontSize: "13px",
    fontWeight: "500",
  },

  statusDotPending: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: "#f59e0b",
  },

  statusDotApproved: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: "#10b981",
  },

  approveButton: {
    backgroundColor: "#10b981",
    color: "#ffffff",
    padding: "8px 16px",
    fontSize: "14px",
    fontWeight: "500",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.2s",
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
  },

  approvedText: {
    color: "#059669",
    fontWeight: "600",
    fontSize: "14px",
  },
};

// Add CSS animations
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  button:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  button:active {
    transform: translateY(0);
  }

  tr:hover {
    background-color: #f9fafb !important;
  }

  @media (max-width: 768px) {
    .stats {
      width: 100%;
    }
  }
`;
document.head.appendChild(styleSheet);

export default AdminProviders;