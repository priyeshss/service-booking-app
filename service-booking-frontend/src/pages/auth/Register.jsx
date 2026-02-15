import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await api.post("/register", form);

      // Store token
      localStorage.setItem("token", res.data.access_token);

      navigate("/customer"); // default redirect
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.registerCard}>
        {/* Logo/Brand Section */}
        <div style={styles.brandSection}>
          <div style={styles.logo}>🎯</div>
          <h1 style={styles.brandTitle}>Join Service Booking</h1>
          <p style={styles.brandSubtitle}>
            Create your account to start booking services
          </p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Error Alert */}
          {error && (
            <div style={styles.errorAlert}>
              <span style={styles.errorIcon}>⚠️</span>
              <span style={styles.errorText}>{error}</span>
            </div>
          )}

          {/* Name Input */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>👤</span>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
          </div>

          {/* Email Input */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>📧</span>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
          </div>

          {/* Phone Input */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Phone Number</label>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>📱</span>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={form.phone}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
          </div>

          {/* Password Input */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>🔒</span>
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
          </div>

          {/* Confirm Password Input */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirm Password</label>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>🔐</span>
              <input
                type="password"
                name="password_confirmation"
                placeholder="Confirm your password"
                value={form.password_confirmation}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
          </div>

          {/* Terms & Conditions */}
          <div style={styles.termsSection}>
            <label style={styles.checkboxLabel}>
              <input type="checkbox" required style={styles.checkbox} />
              <span style={styles.termsText}>
                I agree to the{" "}
                <button type="button" style={styles.termsLink}>
                  Terms & Conditions
                </button>{" "}
                and{" "}
                <button type="button" style={styles.termsLink}>
                  Privacy Policy
                </button>
              </span>
            </label>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            style={loading ? styles.registerButtonDisabled : styles.registerButton}
          >
            {loading ? (
              <>
                <span style={styles.buttonSpinner}></span>
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        {/* Divider */}
        <div style={styles.divider}>
          <span style={styles.dividerLine}></span>
          <span style={styles.dividerText}>OR</span>
          <span style={styles.dividerLine}></span>
        </div>

        {/* Login Link */}
        <div style={styles.loginSection}>
          <p style={styles.loginText}>
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              style={styles.loginButton}
            >
              Sign In
            </button>
          </p>
        </div>
      </div>

      {/* Benefits Section */}
      <div style={styles.benefitsSection}>
        <h3 style={styles.benefitsTitle}>What You'll Get</h3>
        <div style={styles.benefitsList}>
          <div style={styles.benefitItem}>
            <div style={styles.benefitIcon}>🎯</div>
            <div style={styles.benefitText}>
              <div style={styles.benefitTitle}>Access to Services</div>
              <div style={styles.benefitDescription}>
                Browse and book from hundreds of verified service providers
              </div>
            </div>
          </div>
          <div style={styles.benefitItem}>
            <div style={styles.benefitIcon}>📊</div>
            <div style={styles.benefitText}>
              <div style={styles.benefitTitle}>Track Bookings</div>
              <div style={styles.benefitDescription}>
                Monitor your service bookings in real-time
              </div>
            </div>
          </div>
          <div style={styles.benefitItem}>
            <div style={styles.benefitIcon}>💳</div>
            <div style={styles.benefitText}>
              <div style={styles.benefitTitle}>Secure Transactions</div>
              <div style={styles.benefitDescription}>
                Safe and encrypted payment processing
              </div>
            </div>
          </div>
          <div style={styles.benefitItem}>
            <div style={styles.benefitIcon}>⭐</div>
            <div style={styles.benefitText}>
              <div style={styles.benefitTitle}>Rate & Review</div>
              <div style={styles.benefitDescription}>
                Share your experience and help others choose
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Developer Info Section */}
      <div style={styles.developerSection}>
        <div style={styles.developerHeader}>
          <div style={styles.developerBadge}>👨‍💻</div>
          <div>
            <div style={styles.developerTitle}>Developed by Priyesh Surti</div>
            <div style={styles.developerSubtitle}>Full Stack Developer</div>
          </div>
        </div>
        <div style={styles.socialLinks}>
          <a
            href="https://www.instagram.com/the_pss_?igsh=eWVhZ2cwaTVyeTJ5"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.socialLink}
          >
            <span style={styles.socialIcon}>📷</span>
            <span style={styles.socialText}>Instagram</span>
          </a>
          <a
            href="https://www.linkedin.com/in/priyesh-surti-843ba0147"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.socialLink}
          >
            <span style={styles.socialIcon}>💼</span>
            <span style={styles.socialText}>LinkedIn</span>
          </a>
          <a
            href="https://youtube.com/@the_pss_priyeshsurti?si=bkZkP_iStzYPcPk9"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.socialLink}
          >
            <span style={styles.socialIcon}>🎥</span>
            <span style={styles.socialText}>YouTube</span>
          </a>
        </div>
      </div>
    </div>
  );
};

/* Styles */
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    backgroundColor: "#f5f7fa",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },

  registerCard: {
    width: "100%",
    maxWidth: "480px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "40px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1), 0 6px 10px rgba(0, 0, 0, 0.08)",
    marginBottom: "24px",
  },

  brandSection: {
    textAlign: "center",
    marginBottom: "32px",
  },

  logo: {
    fontSize: "56px",
    marginBottom: "16px",
    animation: "float 3s ease-in-out infinite",
  },

  brandTitle: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1a202c",
    margin: "0 0 8px 0",
  },

  brandSubtitle: {
    fontSize: "15px",
    color: "#718096",
    margin: 0,
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  errorAlert: {
    backgroundColor: "#fee2e2",
    border: "1px solid #fecaca",
    borderRadius: "8px",
    padding: "12px 16px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  errorIcon: {
    fontSize: "20px",
    flexShrink: 0,
  },

  errorText: {
    fontSize: "14px",
    color: "#991b1b",
    fontWeight: "500",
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
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    outline: "none",
    transition: "all 0.2s",
    fontFamily: "inherit",
  },

  termsSection: {
    marginTop: "-4px",
  },

  checkboxLabel: {
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
    cursor: "pointer",
  },

  checkbox: {
    width: "16px",
    height: "16px",
    marginTop: "2px",
    cursor: "pointer",
    flexShrink: 0,
  },

  termsText: {
    fontSize: "13px",
    color: "#6b7280",
    lineHeight: "1.5",
  },

  termsLink: {
    backgroundColor: "transparent",
    color: "#3b82f6",
    border: "none",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    padding: 0,
    textDecoration: "underline",
  },

  registerButton: {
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
    marginTop: "8px",
  },

  registerButtonDisabled: {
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
    marginTop: "8px",
    opacity: 0.7,
  },

  buttonSpinner: {
    width: "16px",
    height: "16px",
    border: "2px solid #ffffff",
    borderTop: "2px solid transparent",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },

  divider: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    margin: "24px 0",
  },

  dividerLine: {
    flex: 1,
    height: "1px",
    backgroundColor: "#e5e7eb",
  },

  dividerText: {
    fontSize: "13px",
    color: "#9ca3af",
    fontWeight: "500",
  },

  loginSection: {
    textAlign: "center",
  },

  loginText: {
    fontSize: "14px",
    color: "#6b7280",
    margin: 0,
  },

  loginButton: {
    backgroundColor: "transparent",
    color: "#3b82f6",
    border: "none",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },

  benefitsSection: {
    width: "100%",
    maxWidth: "480px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "32px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
    marginBottom: "24px",
  },

  benefitsTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1f2937",
    margin: "0 0 20px 0",
    textAlign: "center",
  },

  benefitsList: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  benefitItem: {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },

  benefitIcon: {
    fontSize: "24px",
    flexShrink: 0,
  },

  benefitText: {
    flex: 1,
  },

  benefitTitle: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "4px",
  },

  benefitDescription: {
    fontSize: "14px",
    color: "#6b7280",
    lineHeight: "1.5",
  },

  developerSection: {
    width: "100%",
    maxWidth: "480px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
    border: "2px solid #3b82f6",
  },

  developerHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "16px",
    paddingBottom: "16px",
    borderBottom: "1px solid #e5e7eb",
  },

  developerBadge: {
    fontSize: "32px",
    flexShrink: 0,
  },

  developerTitle: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: "2px",
  },

  developerSubtitle: {
    fontSize: "13px",
    color: "#6b7280",
  },

  socialLinks: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
  },

  socialLink: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
    padding: "12px",
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
    textDecoration: "none",
    transition: "all 0.2s",
    border: "1px solid #e5e7eb",
  },

  socialIcon: {
    fontSize: "24px",
  },

  socialText: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#374151",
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

  .loginButton:hover, .termsLink:hover {
    text-decoration: underline;
  }

  a[style*="socialLink"]:hover {
    background-color: #eff6ff !important;
    border-color: #3b82f6 !important;
    transform: translateY(-2px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
`;
document.head.appendChild(styleSheet);

export default Register;