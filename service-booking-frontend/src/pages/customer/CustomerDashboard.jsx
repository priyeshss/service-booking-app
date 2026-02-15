import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    acceptedBookings: 0,
    completedBookings: 0,
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [availableServices, setAvailableServices] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch bookings
      const bookingsRes = await api.get("/customer/bookings/status");
      const bookings = bookingsRes.data.data ?? bookingsRes.data;

      // Calculate stats
      const totalBookings = bookings.length;
      const pendingBookings = bookings.filter((b) => b.status === "pending").length;
      const acceptedBookings = bookings.filter((b) => b.status === "accepted").length;
      const completedBookings = bookings.filter((b) => b.status === "completed").length;

      setStats({
        totalBookings,
        pendingBookings,
        acceptedBookings,
        completedBookings,
      });

      // Get recent bookings (last 5)
      setRecentBookings(bookings.slice(0, 5));

      // Fetch available services
      const servicesRes = await api.get("/services");
      const services = servicesRes.data.data ?? servicesRes.data;
      setAvailableServices(services.filter((s) => s.is_active).slice(0, 6));
    } catch (err) {
      console.error("Error fetching dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      pending: styles.statusPending,
      accepted: styles.statusAccepted,
      rejected: styles.statusRejected,
      completed: styles.statusCompleted,
      cancelled: styles.statusCancelled,
    };

    const statusDots = {
      pending: styles.statusDotPending,
      accepted: styles.statusDotAccepted,
      rejected: styles.statusDotRejected,
      completed: styles.statusDotCompleted,
      cancelled: styles.statusDotCancelled,
    };

    return (
      <span style={statusStyles[status] || styles.statusPending}>
        <span style={statusDots[status] || styles.statusDotPending}></span>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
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
          <h1 style={styles.title}>Welcome Back! 👋</h1>
          <p style={styles.subtitle}>Manage your service bookings and explore new services</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statIcon} style={{ ...styles.statIcon, backgroundColor: "#eff6ff" }}>
            📊
          </div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Total Bookings</div>
            <div style={styles.statValue}>{stats.totalBookings}</div>
            <div style={styles.statSubtext}>All time bookings</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statIcon} style={{ ...styles.statIcon, backgroundColor: "#fef3c7" }}>
            ⏳
          </div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Pending</div>
            <div style={styles.statValue}>{stats.pendingBookings}</div>
            <div style={styles.statSubtext}>Awaiting confirmation</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statIcon} style={{ ...styles.statIcon, backgroundColor: "#dbeafe" }}>
            ✓
          </div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Accepted</div>
            <div style={styles.statValue}>{stats.acceptedBookings}</div>
            <div style={styles.statSubtext}>Confirmed bookings</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statIcon} style={{ ...styles.statIcon, backgroundColor: "#d1fae5" }}>
            🎉
          </div>
          <div style={styles.statContent}>
            <div style={styles.statLabel}>Completed</div>
            <div style={styles.statValue}>{stats.completedBookings}</div>
            <div style={styles.statSubtext}>Services completed</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={styles.quickActions}>
        <h2 style={styles.sectionTitle}>Quick Actions</h2>
        <div style={styles.actionGrid}>
          <button
            onClick={() => navigate("/customer/bookings")}
            style={styles.actionCard}
          >
            <div style={styles.actionIcon}>📅</div>
            <div style={styles.actionTitle}>My Bookings</div>
            <div style={styles.actionDescription}>
              View and manage your service bookings
            </div>
          </button>

          <button
            onClick={() => navigate("/customer/services")}
            style={styles.actionCard}
          >
            <div style={styles.actionIcon}>🔍</div>
            <div style={styles.actionTitle}>Browse Services</div>
            <div style={styles.actionDescription}>
              Explore and book new services
            </div>
          </button>

          <button
            onClick={() => navigate("/customer/apply-provider")}
            style={styles.actionCard}
          >
            <div style={styles.actionIcon}>🚀</div>
            <div style={styles.actionTitle}>Become a Provider</div>
            <div style={styles.actionDescription}>
              Start offering your own services
            </div>
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={styles.contentGrid}>
        {/* Recent Bookings */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Recent Bookings</h2>
            <button
              onClick={() => navigate("/customer/bookings")}
              style={styles.viewAllButton}
            >
              View All →
            </button>
          </div>

          {recentBookings.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>📭</div>
              <h3 style={styles.emptyTitle}>No bookings yet</h3>
              <p style={styles.emptyText}>Start by browsing available services</p>
              <button
                onClick={() => navigate("/services")}
                style={styles.browseButton}
              >
                Browse Services
              </button>
            </div>
          ) : (
            <div style={styles.bookingsList}>
              {recentBookings.map((booking) => (
                <div key={booking.booking_id} style={styles.bookingItem}>
                  <div style={styles.bookingMain}>
                    <div style={styles.bookingIcon}>📋</div>
                    <div style={styles.bookingInfo}>
                      <div style={styles.bookingService}>{booking.service}</div>
                      <div style={styles.bookingProvider}>
                        Provider: {booking.provider}
                      </div>
                    </div>
                  </div>
                  <div style={styles.bookingDetails}>
                    <div style={styles.bookingDate}>
                      {new Date(booking.date).toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    {getStatusBadge(booking.status)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Available Services */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Available Services</h2>
            <button
              onClick={() => navigate("/services")}
              style={styles.viewAllButton}
            >
              View All →
            </button>
          </div>

          {availableServices.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>🔍</div>
              <p style={styles.emptyText}>No services available</p>
            </div>
          ) : (
            <div style={styles.servicesList}>
              {availableServices.map((service) => (
                <div key={service.id} style={styles.serviceItem}>
                  <div style={styles.serviceMain}>
                    <div style={styles.serviceIconBox}>🛠️</div>
                    <div style={styles.serviceInfo}>
                      <div style={styles.serviceName}>{service.name}</div>
                      <div style={styles.serviceDescription}>
                        {service.description.length > 60
                          ? service.description.substring(0, 60) + "..."
                          : service.description}
                      </div>
                    </div>
                  </div>
                  <div style={styles.serviceFooter}>
                    <div style={styles.servicePrice}>
                      ₹
                      {parseFloat(service.price).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })}
                    </div>
                    <button
                      onClick={() => navigate(`/book-service/${service.id}`)}
                      style={styles.bookButton}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tips Section */}
      <div style={styles.tipsCard}>
        <h3 style={styles.tipsTitle}>💡 Quick Tips</h3>
        <div style={styles.tipsList}>
          <div style={styles.tipItem}>
            <span style={styles.tipIcon}>✓</span>
            <span style={styles.tipText}>
              You can cancel bookings before they are accepted by the provider
            </span>
          </div>
          <div style={styles.tipItem}>
            <span style={styles.tipIcon}>✓</span>
            <span style={styles.tipText}>
              Track your booking status in the "My Bookings" section
            </span>
          </div>
          <div style={styles.tipItem}>
            <span style={styles.tipIcon}>✓</span>
            <span style={styles.tipText}>
              Want to offer services? Apply to become a provider anytime
            </span>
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
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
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

  viewAllButton: {
    backgroundColor: "transparent",
    color: "#3b82f6",
    border: "none",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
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
    margin: "0 0 16px 0",
  },

  browseButton: {
    backgroundColor: "#3b82f6",
    color: "#ffffff",
    padding: "10px 20px",
    fontSize: "14px",
    fontWeight: "500",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.2s",
  },

  bookingsList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  bookingItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
    transition: "background-color 0.2s",
  },

  bookingMain: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flex: 1,
  },

  bookingIcon: {
    fontSize: "24px",
    flexShrink: 0,
  },

  bookingInfo: {
    flex: 1,
  },

  bookingService: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "2px",
  },

  bookingProvider: {
    fontSize: "13px",
    color: "#6b7280",
  },

  bookingDetails: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  bookingDate: {
    fontSize: "13px",
    color: "#6b7280",
  },

  statusPending: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    padding: "4px 8px",
    backgroundColor: "#fef3c7",
    color: "#92400e",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "500",
  },

  statusAccepted: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    padding: "4px 8px",
    backgroundColor: "#dbeafe",
    color: "#1e40af",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "500",
  },

  statusRejected: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    padding: "4px 8px",
    backgroundColor: "#fee2e2",
    color: "#991b1b",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "500",
  },

  statusCompleted: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    padding: "4px 8px",
    backgroundColor: "#d1fae5",
    color: "#065f46",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "500",
  },

  statusCancelled: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    padding: "4px 8px",
    backgroundColor: "#e5e7eb",
    color: "#374151",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "500",
  },

  statusDotPending: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: "#f59e0b",
  },

  statusDotAccepted: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: "#3b82f6",
  },

  statusDotRejected: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: "#ef4444",
  },

  statusDotCompleted: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: "#10b981",
  },

  statusDotCancelled: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: "#6b7280",
  },

  servicesList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  serviceItem: {
    padding: "12px",
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
    transition: "background-color 0.2s",
  },

  serviceMain: {
    display: "flex",
    gap: "12px",
    marginBottom: "12px",
  },

  serviceIconBox: {
    width: "40px",
    height: "40px",
    borderRadius: "8px",
    backgroundColor: "#eff6ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    flexShrink: 0,
  },

  serviceInfo: {
    flex: 1,
  },

  serviceName: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "4px",
  },

  serviceDescription: {
    fontSize: "13px",
    color: "#6b7280",
    lineHeight: "1.4",
  },

  serviceFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  servicePrice: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#059669",
  },

  bookButton: {
    backgroundColor: "#3b82f6",
    color: "#ffffff",
    padding: "6px 14px",
    fontSize: "13px",
    fontWeight: "500",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.2s",
  },

  tipsCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },

  tipsTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1f2937",
    margin: "0 0 16px 0",
  },

  tipsList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  tipItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
  },

  tipIcon: {
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    backgroundColor: "#d1fae5",
    color: "#065f46",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: "700",
    flexShrink: 0,
  },

  tipText: {
    fontSize: "14px",
    color: "#374151",
    lineHeight: "1.5",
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

  .bookingItem:hover, .serviceItem:hover {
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

export default CustomerDashboard;