import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../../api/axios";

const BookService = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [service, setService] = useState(null);
  const [loadingService, setLoadingService] = useState(true);

  // Fetch service details
  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await api.get(`/services/${serviceId}`);
        setService(res.data.data ?? res.data);
      } catch (err) {
        console.error("Error fetching service", err);
      } finally {
        setLoadingService(false);
      }
    };

    if (serviceId) {
      fetchService();
    }
  }, [serviceId]);

  // Set minimum date to today
  const today = new Date().toISOString().split("T")[0];

  const submitBooking = async () => {
    if (!date) {
      alert("Please select a booking date");
      return;
    }

    setLoading(true);

    try {
      await api.post("/bookings", {
        service_id: serviceId,
        booking_date: date,
        booking_time: time || null,
        notes: notes || null,
      });

      alert("Booking placed successfully ✅");
      navigate("/customer/bookings");
    } catch (err) {
      console.error(err);
      alert("Booking failed ❌");
    } finally {
      setLoading(false);
    }
  };

  if (loadingService) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingContainer}>
          <div style={styles.spinner}></div>
          <p style={styles.loadingText}>Loading service details...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button onClick={() => navigate(-1)} style={styles.backButton}>
          ← Back
        </button>
      </div>

      <div style={styles.content}>
        {/* Service Info Card */}
        {service && (
          <div style={styles.serviceCard}>
            <div style={styles.serviceIcon}>📋</div>
            <div style={styles.serviceInfo}>
              <h2 style={styles.serviceName}>{service.name}</h2>
              <p style={styles.serviceDescription}>{service.description}</p>
              <div style={styles.priceTag}>
                <span style={styles.priceLabel}>Price:</span>
                <span style={styles.priceValue}>
                  ₹{parseFloat(service.price).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Booking Form */}
        <div style={styles.formCard}>
          <div style={styles.formHeader}>
            <h2 style={styles.formTitle}>Book Your Service</h2>
            <p style={styles.formSubtitle}>
              Fill in the details below to schedule your service
            </p>
          </div>

          <div style={styles.form}>
            {/* Date Input */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Booking Date <span style={styles.required}>*</span>
              </label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>📅</span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={today}
                  required
                  style={styles.input}
                />
              </div>
              <span style={styles.helperText}>
                Select a date for your service appointment
              </span>
            </div>

            {/* Time Input */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Preferred Time <span style={styles.optional}>(optional)</span>
              </label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>🕐</span>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  style={styles.input}
                />
              </div>
              <span style={styles.helperText}>
                Choose your preferred time slot
              </span>
            </div>

            {/* Notes Textarea */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Special Instructions{" "}
                <span style={styles.optional}>(optional)</span>
              </label>
              <textarea
                rows="4"
                placeholder="Enter any special instructions or requirements..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                style={styles.textarea}
              />
              <span style={styles.helperText}>
                Add any specific requirements or notes for the provider
              </span>
            </div>

            {/* Booking Summary */}
            <div style={styles.summaryCard}>
              <h3 style={styles.summaryTitle}>Booking Summary</h3>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>Service:</span>
                <span style={styles.summaryValue}>
                  {service?.name || "N/A"}
                </span>
              </div>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>Date:</span>
                <span style={styles.summaryValue}>
                  {date
                    ? new Date(date).toLocaleDateString("en-IN", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "Not selected"}
                </span>
              </div>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>Time:</span>
                <span style={styles.summaryValue}>
                  {time || "Not specified"}
                </span>
              </div>
              <div style={styles.summaryDivider}></div>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabelBold}>Total Amount:</span>
                <span style={styles.summaryPrice}>
                  ₹
                  {service
                    ? parseFloat(service.price).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })
                    : "0.00"}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={styles.buttonGroup}>
              <button
                onClick={() => navigate(-1)}
                style={styles.cancelButton}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={submitBooking}
                disabled={loading || !date}
                style={
                  loading || !date
                    ? styles.submitButtonDisabled
                    : styles.submitButton
                }
              >
                {loading ? (
                  <>
                    <span style={styles.buttonSpinner}></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <span style={styles.buttonIcon}>✓</span>
                    Confirm Booking
                  </>
                )}
              </button>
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
    maxWidth: "900px",
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    backgroundColor: "#f5f7fa",
    minHeight: "100vh",
  },

  header: {
    marginBottom: "24px",
  },

  backButton: {
    backgroundColor: "transparent",
    color: "#3b82f6",
    border: "none",
    padding: "8px 12px",
    fontSize: "15px",
    fontWeight: "500",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    transition: "all 0.2s",
  },

  content: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  serviceCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    display: "flex",
    gap: "20px",
    alignItems: "flex-start",
  },

  serviceIcon: {
    fontSize: "48px",
    flexShrink: 0,
  },

  serviceInfo: {
    flex: 1,
  },

  serviceName: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#1a202c",
    margin: "0 0 8px 0",
  },

  serviceDescription: {
    fontSize: "15px",
    color: "#6b7280",
    margin: "0 0 16px 0",
    lineHeight: "1.6",
  },

  priceTag: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    backgroundColor: "#f0fdf4",
    padding: "8px 16px",
    borderRadius: "8px",
    border: "1px solid #86efac",
  },

  priceLabel: {
    fontSize: "14px",
    color: "#166534",
    fontWeight: "500",
  },

  priceValue: {
    fontSize: "20px",
    color: "#15803d",
    fontWeight: "700",
  },

  formCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "32px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },

  formHeader: {
    marginBottom: "32px",
  },

  formTitle: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#1a202c",
    margin: "0 0 8px 0",
  },

  formSubtitle: {
    fontSize: "15px",
    color: "#718096",
    margin: 0,
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
  },

  required: {
    color: "#ef4444",
  },

  optional: {
    color: "#9ca3af",
    fontWeight: "400",
    fontSize: "13px",
  },

  inputWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },

  inputIcon: {
    position: "absolute",
    left: "16px",
    fontSize: "18px",
    pointerEvents: "none",
    zIndex: 1,
  },

  input: {
    width: "100%",
    padding: "12px 16px 12px 48px",
    fontSize: "15px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    outline: "none",
    transition: "all 0.2s",
    fontFamily: "inherit",
  },

  textarea: {
    width: "100%",
    padding: "12px 16px",
    fontSize: "15px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    outline: "none",
    transition: "all 0.2s",
    fontFamily: "inherit",
    resize: "vertical",
  },

  helperText: {
    fontSize: "13px",
    color: "#9ca3af",
  },

  summaryCard: {
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
    padding: "20px",
    border: "1px solid #e5e7eb",
  },

  summaryTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#1f2937",
    margin: "0 0 16px 0",
  },

  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
  },

  summaryLabel: {
    fontSize: "14px",
    color: "#6b7280",
  },

  summaryLabelBold: {
    fontSize: "15px",
    color: "#1f2937",
    fontWeight: "600",
  },

  summaryValue: {
    fontSize: "14px",
    color: "#374151",
    fontWeight: "500",
  },

  summaryDivider: {
    height: "1px",
    backgroundColor: "#e5e7eb",
    margin: "12px 0",
  },

  summaryPrice: {
    fontSize: "20px",
    color: "#15803d",
    fontWeight: "700",
  },

  buttonGroup: {
    display: "flex",
    gap: "12px",
    marginTop: "8px",
  },

  cancelButton: {
    flex: 1,
    backgroundColor: "#ffffff",
    color: "#374151",
    padding: "14px 24px",
    fontSize: "16px",
    fontWeight: "600",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s",
  },

  submitButton: {
    flex: 1,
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
  },

  submitButtonDisabled: {
    flex: 1,
    backgroundColor: "#9ca3af",
    color: "#ffffff",
    padding: "14px 24px",
    fontSize: "16px",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "not-allowed",
    transition: "all 0.2s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    opacity: 0.6,
  },

  buttonIcon: {
    fontSize: "18px",
  },

  buttonSpinner: {
    width: "16px",
    height: "16px",
    border: "2px solid #ffffff",
    borderTop: "2px solid transparent",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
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

  input:focus, textarea:focus {
    border-color: #3b82f6 !important;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
  }

  button:not(:disabled):hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  button:active {
    transform: translateY(0);
  }

  @media (max-width: 640px) {
    .buttonGroup {
      flex-direction: column;
    }
  }
`;
document.head.appendChild(styleSheet);

export default BookService;