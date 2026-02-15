import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginCard}>
        {/* Logo/Brand Section */}
        <div style={styles.brandSection}>
          <div style={styles.logo}>🛠️</div>
          <h1 style={styles.brandTitle}>Service Booking</h1>
          <p style={styles.brandSubtitle}>
            Welcome back! Please login to your account
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={submit} style={styles.form}>
          {/* Error Alert */}
          {error && (
            <div style={styles.errorAlert}>
              <span style={styles.errorIcon}>⚠️</span>
              <span style={styles.errorText}>{error}</span>
            </div>
          )}

          {/* Email Input */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>📧</span>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
              />
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div style={styles.optionsRow}>
            <label style={styles.checkboxLabel}>
              <input type="checkbox" style={styles.checkbox} />
              <span style={styles.checkboxText}>Remember me</span>
            </label>
            <button type="button" style={styles.forgotButton}>
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            style={loading ? styles.loginButtonDisabled : styles.loginButton}
          >
            {loading ? (
              <>
                <span style={styles.buttonSpinner}></span>
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Divider */}
        <div style={styles.divider}>
          <span style={styles.dividerLine}></span>
          <span style={styles.dividerText}>OR</span>
          <span style={styles.dividerLine}></span>
        </div>

        {/* Register Link */}
        <div style={styles.registerSection}>
          <p style={styles.registerText}>
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/register")}
              style={styles.registerButton}
            >
              Create Account
            </button>
          </p>
        </div>

        {/* Demo Accounts Info */}
        <div style={styles.demoSection}>
          <details style={styles.demoDetails}>
            <summary style={styles.demoSummary}>View Demo Accounts</summary>
            <div style={styles.demoContent}>
              <div style={styles.demoItem}>
                <div style={styles.demoRole}>Customer</div>
                <div style={styles.demoCredentials}>
                  Email: customer1@test.com<br />
                  Password: password
                </div>
              </div>
              <div style={styles.demoItem}>
                <div style={styles.demoRole}>Provider</div>
                <div style={styles.demoCredentials}>
                  Email: provider1@test.com<br />
                  Password: password
                </div>
              </div>
              <div style={styles.demoItem}>
                <div style={styles.demoRole}>Admin</div>
                <div style={styles.demoCredentials}>
                  Email: admin@test.com<br />
                  Password: password
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>

      {/* Features Section */}
      <div style={styles.featuresSection}>
        <h3 style={styles.featuresTitle}>Why Choose Us?</h3>
        <div style={styles.featuresList}>
          <div style={styles.featureItem}>
            <div style={styles.featureIcon}>✓</div>
            <div style={styles.featureText}>
              <div style={styles.featureTitle}>Trusted Providers</div>
              <div style={styles.featureDescription}>
                All service providers are verified and rated
              </div>
            </div>
          </div>
          <div style={styles.featureItem}>
            <div style={styles.featureIcon}>✓</div>
            <div style={styles.featureText}>
              <div style={styles.featureTitle}>Easy Booking</div>
              <div style={styles.featureDescription}>
                Book services in just a few clicks
              </div>
            </div>
          </div>
          <div style={styles.featureItem}>
            <div style={styles.featureIcon}>✓</div>
            <div style={styles.featureText}>
              <div style={styles.featureTitle}>Secure Payments</div>
              <div style={styles.featureDescription}>
                Your payment information is safe with us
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
            <div style={styles.developerSubtitle}>
              Full Stack Developer
            </div>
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
    background:
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },

  loginCard: {
    width: "100%",
    maxWidth: "440px",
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
    gap: "20px",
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

  optionsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "-8px",
  },

  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
  },

  checkbox: {
    width: "16px",
    height: "16px",
    cursor: "pointer",
  },

  checkboxText: {
    fontSize: "14px",
    color: "#6b7280",
  },

  forgotButton: {
    backgroundColor: "transparent",
    color: "#3b82f6",
    border: "none",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
  },

  loginButton: {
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

  loginButtonDisabled: {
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

  registerSection: {
    textAlign: "center",
  },

  registerText: {
    fontSize: "14px",
    color: "#6b7280",
    margin: 0,
  },

  registerButton: {
    backgroundColor: "transparent",
    color: "#3b82f6",
    border: "none",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },

  demoSection: {
    marginTop: "24px",
    padding: "16px",
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
  },

  demoDetails: {
    cursor: "pointer",
  },

  demoSummary: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
    cursor: "pointer",
    userSelect: "none",
  },

  demoContent: {
    marginTop: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  demoItem: {
    padding: "12px",
    backgroundColor: "#ffffff",
    borderRadius: "6px",
    border: "1px solid #e5e7eb",
  },

  demoRole: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#3b82f6",
    marginBottom: "4px",
  },

  demoCredentials: {
    fontSize: "12px",
    color: "#6b7280",
    fontFamily: "monospace",
    lineHeight: "1.6",
  },

  featuresSection: {
    width: "100%",
    maxWidth: "440px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "32px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
  },

  featuresTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1f2937",
    margin: "0 0 20px 0",
    textAlign: "center",
  },

  featuresList: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  featureItem: {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },

  featureIcon: {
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

  featureText: {
    flex: 1,
  },

  featureTitle: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "4px",
  },

  featureDescription: {
    fontSize: "14px",
    color: "#6b7280",
    lineHeight: "1.5",
  },

  developerSection: {
    width: "100%",
    maxWidth: "440px",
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

  .forgotButton:hover, .registerButton:hover {
    text-decoration: underline;
  }

  details[open] summary {
    margin-bottom: 0;
  }

  a[style*="socialLink"]:hover {
    background-color: #eff6ff !important;
    border-color: #3b82f6 !important;
    transform: translateY(-2px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
`;
document.head.appendChild(styleSheet);

export default Login;