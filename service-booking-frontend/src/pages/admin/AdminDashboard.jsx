import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total_users: 0,
    total_providers: 0,
    pending_providers: 0,
    approved_providers: 0,
    total_bookings: 0,
    pending_bookings: 0,
    completed_bookings: 0,
    total_services: 0,
  });
  const [recentProviders, setRecentProviders] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch main stats
      const statsRes = await api.get("/admin/dashboard");
      setStats(statsRes.data);

      // Fetch recent pending providers
      const providersRes = await api.get("/admin/providers/pending");
      const providers = providersRes.data.data ?? providersRes.data;
      setRecentProviders(providers.slice(0, 5));
    } catch (err) {
      console.error("Error fetching dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  const approveProvider = async (id) => {
    if (!window.confirm("Are you sure you want to approve this provider?"))
      return;

    try {
      await api.post(`/admin/providers/${id}/approve`);
      setRecentProviders((prev) => prev.filter((p) => p.id !== id));
      // Update stats
      setStats((prev) => ({
        ...prev,
        pending_providers: prev.pending_providers - 1,
        approved_providers: prev.approved_providers + 1,
      }));
      alert("Provider approved successfully");
    } catch (err) {
      alert("Failed to approve provider");
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingContainer}>
          <div style={styles.spinner}></div>
          <p style={styles.loadingText}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Admin Dashboard</h1>
          <p style={styles.subtitle}>
            Platform overview and management controls
          </p>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, backgroundColor: "#eff6ff" }}>
            👥
          </div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Total Users</div>
            <div style={styles.statValue}>{stats.total_users}</div>
            <div style={styles.statSubtext}>Registered users</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, backgroundColor: "#f0fdf4" }}>
            🏢
          </div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Total Providers</div>
            <div style={styles.statValue}>{stats.total_providers}</div>
            <div style={styles.statSubtext}>
              {stats.approved_providers} approved
            </div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, backgroundColor: "#fef3c7" }}>
            ⏳
          </div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Pending Approvals</div>
            <div style={styles.statValue}>{stats.pending_providers}</div>
            <div style={styles.statSubtext}>Awaiting review</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, backgroundColor: "#e0e7ff" }}>
            📅
          </div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Total Bookings</div>
            <div style={styles.statValue}>{stats.total_bookings}</div>
            <div style={styles.statSubtext}>All bookings</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, backgroundColor: "#fce7f3" }}>
            📋
          </div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Active Services</div>
            <div style={styles.statValue}>{stats.total_services || 0}</div>
            <div style={styles.statSubtext}>Services offered</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, backgroundColor: "#d1fae5" }}>
            ✓
          </div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Completed</div>
            <div style={styles.statValue}>
              {stats.completed_bookings || 0}
            </div>
            <div style={styles.statSubtext}>Successful bookings</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={styles.quickActions}>
        <h2 style={styles.sectionTitle}>Quick Actions</h2>
        <div style={styles.actionGrid}>
          <button
            onClick={() => navigate("/admin/providers")}
            style={styles.actionCard}
          >
            <div style={styles.actionIcon}>🏢</div>
            <div style={styles.actionTitle}>Manage Providers</div>
            <div style={styles.actionDescription}>
              Review and approve provider applications
            </div>
            {stats.pending_providers > 0 && (
              <div style={styles.actionBadge}>
                {stats.pending_providers} pending
              </div>
            )}
          </button>

          <button
            onClick={() => navigate("/admin/services")}
            style={styles.actionCard}
          >
            <div style={styles.actionIcon}>🛠️</div>
            <div style={styles.actionTitle}>View Services</div>
            <div style={styles.actionDescription}>
              Monitor all services on the platform
            </div>
          </button>

          <button
            onClick={() => navigate("/admin/bookings")}
            style={styles.actionCard}
          >
            <div style={styles.actionIcon}>📊</div>
            <div style={styles.actionTitle}>Booking Reports</div>
            <div style={styles.actionDescription}>
              View booking analytics and reports
            </div>
          </button>
        </div>
      </div>

      {/* Content Grid */}
      <div style={styles.contentGrid}>
        {/* Pending Providers */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Pending Provider Approvals</h2>
            {stats.pending_providers > 0 && (
              <span style={styles.pendingBadge}>
                {stats.pending_providers} pending
              </span>
            )}
          </div>

          {recentProviders.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>🎉</div>
              <h3 style={styles.emptyTitle}>All caught up!</h3>
              <p style={styles.emptyText}>
                No pending provider applications to review
              </p>
            </div>
          ) : (
            <div style={styles.providersList}>
              {recentProviders.map((provider) => (
                <div key={provider.id} style={styles.providerItem}>
                  <div style={styles.providerMain}>
                    <div style={styles.providerAvatar}>
                      {provider.user?.name?.charAt(0).toUpperCase() || "P"}
                    </div>
                    <div style={styles.providerInfo}>
                      <div style={styles.providerName}>
                        {provider.user?.name || "N/A"}
                      </div>
                      <div style={styles.providerEmail}>
                        {provider.user?.email || "N/A"}
                      </div>
                      <div style={styles.providerDate}>
                        Applied:{" "}
                        {provider.created_at
                          ? new Date(provider.created_at).toLocaleDateString(
                              "en-IN",
                              {
                                month: "short",
                                day: "numeric",
                              }
                            )
                          : "N/A"}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => approveProvider(provider.id)}
                    style={styles.approveButton}
                  >
                    ✓ Approve
                  </button>
                </div>
              ))}
              {stats.pending_providers > 5 && (
                <button
                  onClick={() => navigate("/admin/providers")}
                  style={styles.viewAllButton}
                >
                  View All {stats.pending_providers} Applications →
                </button>
              )}
            </div>
          )}
        </div>

        {/* Platform Statistics */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Platform Statistics</h2>
          </div>

          <div style={styles.statisticsList}>
            <div style={styles.statisticItem}>
              <div style={styles.statisticLabel}>Provider Approval Rate</div>
              <div style={styles.statisticBar}>
                <div
                  style={{
                    ...styles.statisticBarFill,
                    width: `${
                      stats.total_providers > 0
                        ? (stats.approved_providers / stats.total_providers) *
                          100
                        : 0
                    }%`,
                    backgroundColor: "#10b981",
                  }}
                ></div>
              </div>
              <div style={styles.statisticValue}>
                {stats.total_providers > 0
                  ? Math.round(
                      (stats.approved_providers / stats.total_providers) * 100
                    )
                  : 0}
                %
              </div>
            </div>

            <div style={styles.statisticItem}>
              <div style={styles.statisticLabel}>Booking Completion Rate</div>
              <div style={styles.statisticBar}>
                <div
                  style={{
                    ...styles.statisticBarFill,
                    width: `${
                      stats.total_bookings > 0
                        ? ((stats.completed_bookings || 0) /
                            stats.total_bookings) *
                          100
                        : 0
                    }%`,
                    backgroundColor: "#3b82f6",
                  }}
                ></div>
              </div>
              <div style={styles.statisticValue}>
                {stats.total_bookings > 0
                  ? Math.round(
                      ((stats.completed_bookings || 0) / stats.total_bookings) *
                        100
                    )
                  : 0}
                %
              </div>
            </div>

            <div style={styles.statisticItem}>
              <div style={styles.statisticLabel}>Active Bookings</div>
              <div style={styles.statisticBar}>
                <div
                  style={{
                    ...styles.statisticBarFill,
                    width: `${
                      stats.total_bookings > 0
                        ? ((stats.pending_bookings || 0) /
                            stats.total_bookings) *
                          100
                        : 0
                    }%`,
                    backgroundColor: "#f59e0b",
                  }}
                ></div>
              </div>
              <div style={styles.statisticValue}>
                {stats.pending_bookings || 0} pending
              </div>
            </div>

            <div style={styles.statisticDivider}></div>

            <div style={styles.summaryGrid}>
              <div style={styles.summaryItem}>
                <div style={styles.summaryValue}>
                  {stats.total_users - stats.total_providers}
                </div>
                <div style={styles.summaryLabel}>Customers</div>
              </div>
              <div style={styles.summaryItem}>
                <div style={styles.summaryValue}>
                  {stats.approved_providers}
                </div>
                <div style={styles.summaryLabel}>Active Providers</div>
              </div>
              <div style={styles.summaryItem}>
                <div style={styles.summaryValue}>
                  {stats.total_services || 0}
                </div>
                <div style={styles.summaryLabel}>Services</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System Health */}
      <div style={styles.healthCard}>
        <h3 style={styles.healthTitle}>System Health</h3>
        <div style={styles.healthGrid}>
          <div style={styles.healthItem}>
            <div style={{ ...styles.healthIcon, color: "#10b981" }}>●</div>
            <div style={styles.healthLabel}>Platform Status</div>
            <div style={styles.healthValue}>Operational</div>
          </div>
          <div style={styles.healthItem}>
            <div style={{ ...styles.healthIcon, color: "#10b981" }}>●</div>
            <div style={styles.healthLabel}>Database</div>
            <div style={styles.healthValue}>Connected</div>
          </div>
          <div style={styles.healthItem}>
            <div
              style={{
                ...styles.healthIcon,
                color: stats.pending_providers > 10 ? "#f59e0b" : "#10b981",
              }}
            >
              ●
            </div>
            <div style={styles.healthLabel}>Pending Reviews</div>
            <div style={styles.healthValue}>
              {stats.pending_providers > 10 ? "Action Needed" : "Normal"}
            </div>
          </div>
        </div>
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
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    backgroundColor: "#f5f7fa",
    minHeight: "100vh",
  },

  header: {
    marginBottom: "32px",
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

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
    marginBottom: "32px",
  },

  statCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    display: "flex",
    gap: "16px",
    alignItems: "flex-start",
  },

  statIcon: {
    width: "48px",
    height: "48px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    flexShrink: 0,
  },

  statContent: {
    flex: 1,
  },

  statLabel: {
    fontSize: "14px",
    color: "#6b7280",
    marginBottom: "4px",
  },

  statValue: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: "4px",
  },

  statSubtext: {
    fontSize: "13px",
    color: "#9ca3af",
  },

  quickActions: {
    marginBottom: "32px",
  },

  sectionTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "16px",
  },

  actionGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "16px",
  },

  actionCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    border: "2px solid transparent",
    cursor: "pointer",
    transition: "all 0.2s",
    textAlign: "left",
    position: "relative",
  },

  actionIcon: {
    fontSize: "32px",
    marginBottom: "12px",
  },

  actionTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "4px",
  },

  actionDescription: {
    fontSize: "14px",
    color: "#6b7280",
  },

  actionBadge: {
    position: "absolute",
    top: "16px",
    right: "16px",
    backgroundColor: "#fef3c7",
    color: "#92400e",
    padding: "4px 8px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "500",
  },

  contentGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
    marginBottom: "24px",
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  cardTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1f2937",
    margin: 0,
  },

  pendingBadge: {
    backgroundColor: "#fef3c7",
    color: "#92400e",
    padding: "4px 12px",
    borderRadius: "12px",
    fontSize: "13px",
    fontWeight: "500",
  },

  emptyState: {
    textAlign: "center",
    padding: "40px 20px",
  },

  emptyIcon: {
    fontSize: "48px",
    marginBottom: "12px",
  },

  emptyTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#374151",
    margin: "0 0 8px 0",
  },

  emptyText: {
    fontSize: "14px",
    color: "#9ca3af",
    margin: 0,
  },

  providersList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  providerItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
    transition: "background-color 0.2s",
  },

  providerMain: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flex: 1,
  },

  providerAvatar: {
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
    flexShrink: 0,
  },

  providerInfo: {
    flex: 1,
  },

  providerName: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "2px",
  },

  providerEmail: {
    fontSize: "13px",
    color: "#6b7280",
    marginBottom: "2px",
  },

  providerDate: {
    fontSize: "12px",
    color: "#9ca3af",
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

  viewAllButton: {
    width: "100%",
    backgroundColor: "#f3f4f6",
    color: "#3b82f6",
    padding: "12px",
    fontSize: "14px",
    fontWeight: "500",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.2s",
    marginTop: "8px",
  },

  statisticsList: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  statisticItem: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  statisticLabel: {
    fontSize: "14px",
    color: "#6b7280",
    fontWeight: "500",
  },

  statisticBar: {
    width: "100%",
    height: "8px",
    backgroundColor: "#e5e7eb",
    borderRadius: "4px",
    overflow: "hidden",
  },

  statisticBarFill: {
    height: "100%",
    borderRadius: "4px",
    transition: "width 0.3s ease",
  },

  statisticValue: {
    fontSize: "14px",
    color: "#1f2937",
    fontWeight: "600",
  },

  statisticDivider: {
    height: "1px",
    backgroundColor: "#e5e7eb",
    margin: "8px 0",
  },

  summaryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
  },

  summaryItem: {
    textAlign: "center",
    padding: "12px",
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
  },

  summaryValue: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: "4px",
  },

  summaryLabel: {
    fontSize: "12px",
    color: "#6b7280",
  },

  healthCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },

  healthTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1f2937",
    margin: "0 0 16px 0",
  },

  healthGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
  },

  healthItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px",
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
  },

  healthIcon: {
    fontSize: "24px",
    flexShrink: 0,
  },

  healthLabel: {
    flex: 1,
    fontSize: "14px",
    color: "#6b7280",
  },

  healthValue: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1f2937",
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

  .actionCard:hover {
    border-color: #3b82f6 !important;
    box-shadow: 0 4px 6px rgba(59, 130, 246, 0.1) !important;
  }

  .providerItem:hover {
    background-color: #f3f4f6 !important;
  }

  @media (max-width: 1024px) {
    .contentGrid {
      grid-template-columns: 1fr !important;
    }
  }

  @media (max-width: 768px) {
    .statsGrid, .actionGrid {
      grid-template-columns: 1fr !important;
    }
  }
`;
document.head.appendChild(styleSheet);

export default AdminDashboard;