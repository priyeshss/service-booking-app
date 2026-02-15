import { useState } from "react";
import api from "../../api/axios";

const ApplyProvider = () => {
  const [form, setForm] = useState({
    company_name: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const res = await api.post("/provider/apply", form);
      setMessage(res.data.message);
      // Clear form on success
      setForm({ company_name: "", phone: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {/* Hero Section */}
        <div style={styles.heroSection}>
          <div style={styles.iconWrapper}>
            <div style={styles.icon}>🚀</div>
          </div>
          <h1 style={styles.title}>Become a Service Provider</h1>
          <p style={styles.subtitle}>
            Join our platform and start offering your professional services to
            customers in your area
          </p>
        </div>

        {/* Benefits Section */}
        <div style={styles.benefitsCard}>
          <h3 style={styles.benefitsTitle}>Why Join Us?</h3>
          <div style={styles.benefitsList}>
            <div style={styles.benefitItem}>
              <span style={styles.benefitIcon}>✓</span>
              <span style={styles.benefitText}>
                Reach thousands of potential customers
              </span>
            </div>
            <div style={styles.benefitItem}>
              <span style={styles.benefitIcon}>✓</span>
              <span style={styles.benefitText}>
                Manage your bookings efficiently
              </span>
            </div>
            <div style={styles.benefitItem}>
              <span style={styles.benefitIcon}>✓</span>
              <span style={styles.benefitText}>
                Flexible scheduling and pricing
              </span>
            </div>
            <div style={styles.benefitItem}>
              <span style={styles.benefitIcon}>✓</span>
              <span style={styles.benefitText}>
                Secure and reliable payment system
              </span>
            </div>
          </div>
        </div>

        {/* Application Form */}
        <div style={styles.formCard}>
          <div style={styles.formHeader}>
            <h2 style={styles.formTitle}>Application Form</h2>
            <p style={styles.formSubtitle}>
              Fill in your details below to get started
            </p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Company/Business Name <span style={styles.required}>*</span>
              </label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>🏢</span>
                <input
                  type="text"
                  name="company_name"
                  placeholder="Enter your company or business name"
                  value={form.company_name}
                  onChange={handleChange}
                  required
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Contact Phone <span style={styles.required}>*</span>
              </label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>📱</span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your contact number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  style={styles.input}
                />
              </div>
              <span style={styles.helperText}>
                We'll use this number to contact you regarding your application
              </span>
            </div>

            {/* Success Message */}
            {message && (
              <div style={styles.successAlert}>
                <span style={styles.alertIcon}>✓</span>
                <div>
                  <div style={styles.alertTitle}>Application Submitted!</div>
                  <div style={styles.alertMessage}>{message}</div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div style={styles.errorAlert}>
                <span style={styles.alertIconError}>✕</span>
                <div>
                  <div style={styles.alertTitle}>Submission Failed</div>
                  <div style={styles.alertMessage}>{error}</div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              style={loading ? styles.submitButtonDisabled : styles.submitButton}
            >
              {loading ? (
                <>
                  <span style={styles.buttonSpinner}></span>
                  Submitting Application...
                </>
              ) : (
                <>
                  <span style={styles.buttonIcon}>✓</span>
                  Submit Application
                </>
              )}
            </button>
          </form>

          {/* Info Footer */}
          <div style={styles.infoFooter}>
            <div style={styles.infoIcon}>ℹ️</div>
            <p style={styles.infoText}>
              After submitting, our team will review your application and contact
              you within 2-3 business days.
            </p>
          </div>
        </div>

        {/* Additional Info Section */}
        <div style={styles.nextStepsCard}>
          <h3 style={styles.nextStepsTitle}>What Happens Next?</h3>
          <div style={styles.stepsList}>
            <div style={styles.step}>
              <div style={styles.stepNumber}>1</div>
              <div style={styles.stepContent}>
                <div style={styles.stepTitle}>Application Review</div>
                <div style={styles.stepDescription}>
                  Our team reviews your application and verifies your details
                </div>
              </div>
            </div>
            <div style={styles.step}>
              <div style={styles.stepNumber}>2</div>
              <div style={styles.stepContent}>
                <div style={styles.stepTitle}>Approval & Setup</div>
                <div style={styles.stepDescription}>
                  Once approved, you'll receive credentials to set up your profile
                </div>
              </div>
            </div>
            <div style={styles.step}>
              <div style={styles.stepNumber}>3</div>
              <div style={styles.stepContent}>
                <div style={styles.stepTitle}>Start Offering Services</div>
                <div style={styles.stepDescription}>
                  Add your services and start accepting bookings from customers
                </div>
              </div>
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
    maxWidth: "700px",
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    backgroundColor: "#f5f7fa",
    minHeight: "100vh",
  },

  content: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  heroSection: {
    textAlign: "center",
    marginBottom: "16px",
  },

  iconWrapper: {
    marginBottom: "20px",
  },

  icon: {
    fontSize: "72px",
    display: "inline-block",
    animation: "float 3s ease-in-out infinite",
  },

  title: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#1a202c",
    margin: "0 0 12px 0",
  },

  subtitle: {
    fontSize: "18px",
    color: "#718096",
    margin: 0,
    lineHeight: "1.6",
  },

  benefitsCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },

  benefitsTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1f2937",
    margin: "0 0 16px 0",
  },

  benefitsList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  benefitItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  benefitIcon: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    backgroundColor: "#d1fae5",
    color: "#065f46",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: "700",
    flexShrink: 0,
  },

  benefitText: {
    fontSize: "15px",
    color: "#374151",
  },

  formCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "32px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },

  formHeader: {
    marginBottom: "24px",
  },

  formTitle: {
    fontSize: "22px",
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
    gap: "20px",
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

  helperText: {
    fontSize: "13px",
    color: "#9ca3af",
  },

  successAlert: {
    backgroundColor: "#d1fae5",
    border: "1px solid #86efac",
    borderRadius: "8px",
    padding: "16px",
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },

  errorAlert: {
    backgroundColor: "#fee2e2",
    border: "1px solid #fecaca",
    borderRadius: "8px",
    padding: "16px",
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },

  alertIcon: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    backgroundColor: "#10b981",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: "700",
    flexShrink: 0,
  },

  alertIconError: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    backgroundColor: "#ef4444",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: "700",
    flexShrink: 0,
  },

  alertTitle: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#065f46",
    marginBottom: "4px",
  },

  alertMessage: {
    fontSize: "14px",
    color: "#065f46",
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
  },

  submitButtonDisabled: {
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

  infoFooter: {
    marginTop: "24px",
    padding: "16px",
    backgroundColor: "#eff6ff",
    borderRadius: "8px",
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },

  infoIcon: {
    fontSize: "20px",
    flexShrink: 0,
  },

  infoText: {
    fontSize: "14px",
    color: "#1e40af",
    margin: 0,
    lineHeight: "1.5",
  },

  nextStepsCard: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },

  nextStepsTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1f2937",
    margin: "0 0 20px 0",
  },

  stepsList: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  step: {
    display: "flex",
    gap: "16px",
    alignItems: "flex-start",
  },

  stepNumber: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: "#3b82f6",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    fontWeight: "700",
    flexShrink: 0,
  },

  stepContent: {
    flex: 1,
  },

  stepTitle: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "4px",
  },

  stepDescription: {
    fontSize: "14px",
    color: "#6b7280",
    lineHeight: "1.5",
  },
};

// Add CSS animations
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }

  input:focus {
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
`;
document.head.appendChild(styleSheet);

export default ApplyProvider;