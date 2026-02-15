import { useEffect, useState } from "react";
import api from "../../api/axios";

const ProviderServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
  });

  // Fetch services
  const fetchServices = async () => {
    try {
      const res = await api.get("/provider/services");
      setServices(res.data.data ?? res.data);
    } catch (err) {
      console.error("Error fetching services", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create service
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/provider/services", form);
      await fetchServices();
      setForm({ name: "", description: "", price: "" });
      alert("Service created successfully");
    } catch (err) {
      alert("Failed to create service");
      console.error(err);
    }
  };

  const toggleStatus = async (id) => {
    try {
      await api.patch(`/services/${id}/toggle`);
      await fetchServices();
    } catch (error) {
      alert("Failed to update service status");
      console.error(error);
    }
  };

const handleDelete = async (id) => {
  const confirm = window.confirm(
    "Are you sure? This service will be removed from customer listings."
  );

  if (!confirm) return;

  try {
    await api.delete(`/services/${id}`);

    // Remove instantly from UI
    setServices((prev) => prev.filter((s) => s.id !== id));

  } catch (error) {
    alert("Failed to delete service");
    console.error(error);
  }
};


  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>My Services</h1>
        <p style={styles.subtitle}>Manage your service offerings and availability</p>
      </div>

      {/* CREATE SERVICE FORM */}
      <div style={styles.formCard}>
        <div style={styles.formHeader}>
          <h2 style={styles.formTitle}>Add New Service</h2>
          <p style={styles.formSubtitle}>Fill in the details to create a new service</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGrid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Service Name</label>
              <input
                type="text"
                name="name"
                placeholder="e.g., House Cleaning"
                value={form.name}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Price (₹)</label>
              <input
                type="number"
                name="price"
                placeholder="0.00"
                value={form.price}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Description</label>
            <textarea
              name="description"
              placeholder="Describe your service in detail..."
              value={form.description}
              onChange={handleChange}
              required
              style={styles.textarea}
              rows="4"
            />
          </div>

          <button type="submit" style={styles.submitButton}>
            <span style={styles.buttonIcon}>+</span>
            Create Service
          </button>
        </form>
      </div>

      {/* SERVICES LIST */}
      <div style={styles.servicesSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Your Services</h2>
          <span style={styles.badge}>{services.length} {services.length === 1 ? 'Service' : 'Services'}</span>
        </div>

        {loading ? (
          <div style={styles.loadingContainer}>
            <div style={styles.spinner}></div>
            <p style={styles.loadingText}>Loading services...</p>
          </div>
        ) : services.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📋</div>
            <h3 style={styles.emptyTitle}>No services yet</h3>
            <p style={styles.emptyText}>Create your first service to get started</p>
          </div>
        ) : (
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeaderRow}>
                  <th style={styles.tableHeader}>Service Name</th>
                  <th style={styles.tableHeader}>Description</th>
                  <th style={styles.tableHeader}>Price</th>
                  <th style={styles.tableHeader}>Status</th>
                  <th style={styles.tableHeader}>Actions</th>
                </tr>
              </thead>

              <tbody>
                {services.map((s, index) => (
                  <tr key={s.id} style={index % 2 === 0 ? styles.tableRow : styles.tableRowAlt}>
                    <td style={styles.tableCell}>
                      <div style={styles.serviceName}>{s.name}</div>
                    </td>
                    <td style={styles.tableCell}>
                      <div style={styles.description}>{s.description}</div>
                    </td>
                    <td style={styles.tableCell}>
                      <div style={styles.price}>₹{parseFloat(s.price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                    </td>
                    <td style={styles.tableCell}>
                      {s.is_active ? (
                        <span style={styles.statusActive}>
                          <span style={styles.statusDot}></span>
                          Active
                        </span>
                      ) : (
                        <span style={styles.statusInactive}>
                          <span style={styles.statusDotInactive}></span>
                          Inactive
                        </span>
                      )}
                    </td>
                    <td style={styles.tableCell}>
                      <div style={styles.actionButtons}>
                        <button
                          onClick={() => toggleStatus(s.id)}
                          style={s.is_active ? styles.deactivateButton : styles.activateButton}
                        >
                          {s.is_active ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          onClick={() => handleDelete(s.id)}
                          style={styles.deleteButton}
                        >
                          Delete
                        </button>
                      </div>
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
    marginBottom: "40px",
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

  formCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "32px",
    marginBottom: "40px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)",
  },

  formHeader: {
    marginBottom: "24px",
  },

  formTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#2d3748",
    margin: "0 0 4px 0",
  },

  formSubtitle: {
    fontSize: "14px",
    color: "#718096",
    margin: 0,
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#374151",
  },

  input: {
    padding: "12px 16px",
    fontSize: "15px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    outline: "none",
    transition: "all 0.2s",
    fontFamily: "inherit",
  },

  textarea: {
    padding: "12px 16px",
    fontSize: "15px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    outline: "none",
    transition: "all 0.2s",
    fontFamily: "inherit",
    resize: "vertical",
  },

  submitButton: {
    backgroundColor: "#3b82f6",
    color: "#ffffff",
    padding: "14px 24px",
    fontSize: "16px",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    alignSelf: "flex-start",
  },

  buttonIcon: {
    fontSize: "20px",
    fontWeight: "bold",
  },

  servicesSection: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "32px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)",
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },

  sectionTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#2d3748",
    margin: 0,
  },

  badge: {
    backgroundColor: "#eff6ff",
    color: "#3b82f6",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "500",
  },

  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "60px 20px",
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
    padding: "60px 20px",
  },

  emptyIcon: {
    fontSize: "64px",
    marginBottom: "16px",
  },

  emptyTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#374151",
    margin: "0 0 8px 0",
  },

  emptyText: {
    fontSize: "15px",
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

  serviceName: {
    fontWeight: "600",
    color: "#1f2937",
  },

  description: {
    color: "#6b7280",
    maxWidth: "300px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },

  price: {
    fontWeight: "600",
    color: "#059669",
    fontSize: "15px",
  },

  statusActive: {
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

  statusInactive: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "4px 12px",
    backgroundColor: "#fee2e2",
    color: "#991b1b",
    borderRadius: "12px",
    fontSize: "13px",
    fontWeight: "500",
  },

  statusDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: "#10b981",
  },

  statusDotInactive: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: "#ef4444",
  },

  activateButton: {
    backgroundColor: "#10b981",
    color: "#ffffff",
    padding: "8px 16px",
    fontSize: "14px",
    fontWeight: "500",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.2s",
  },

  deactivateButton: {
    backgroundColor: "#ef4444",
    color: "#ffffff",
    padding: "8px 16px",
    fontSize: "14px",
    fontWeight: "500",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.2s",
  },

  actionButtons: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
  },

  deleteButton: {
    backgroundColor: "#dc2626",
    color: "#ffffff",
    padding: "8px 16px",
    fontSize: "14px",
    fontWeight: "500",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.2s",
  },
};

// Add CSS animation for spinner
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  input:focus, textarea:focus {
    border-color: #3b82f6 !important;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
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
    .formGrid {
      grid-template-columns: 1fr !important;
    }
  }
`;
document.head.appendChild(styleSheet);

export default ProviderServices;