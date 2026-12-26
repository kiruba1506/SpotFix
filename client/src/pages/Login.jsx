
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, MapPin, ShieldCheck } from "lucide-react";
import API from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await API.post("/auth/login", {
        email: email.trim(),
        password
      });

      const { token, user } = response.data;

      // Verify selected role matches the account role
      if (user.role !== role) {
        setError("Please select the correct account type.");
        return;
      }

      // Save authentication details
      localStorage.setItem("spotfixToken", token);
      localStorage.setItem("spotfixUser", JSON.stringify(user));

      // Navigate according to role
      if (user.role === "student") {
        navigate("/student-dashboard");
      } else {
        navigate("/admin-dashboard");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Login failed. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-brand">
        <div className="brand-logo">
          <MapPin size={25} />
        </div>
        <h1>SpotFix</h1>
        <p>Making our campus better, together.</p>

        <div className="brand-message">
          <h2>Every issue deserves attention.</h2>
          <p>
            Report campus problems, support your community,
            and follow every issue until it gets resolved.
          </p>
        </div>

        <div className="brand-footer">
          <ShieldCheck size={18} />
          Transparent. Connected. Accountable.
        </div>
      </div>

      <div className="login-form-section">
        <div className="login-card">
          <span className="welcome-label">WELCOME TO SPOTFIX</span>
          <h2>Sign in to your account</h2>
          <p className="login-subtitle">
            Enter your details to continue.
          </p>

          <div className="role-selector">
            <button
              type="button"
              className={role === "student" ? "active" : ""}
              onClick={() => setRole("student")}
            >
              Student
            </button>

            <button
              type="button"
              className={role === "admin" ? "active" : ""}
              onClick={() => setRole("admin")}
            >
              Administrator
            </button>
          </div>

          {error && <p className="form-error">{error}</p>}

          <form onSubmit={handleLogin}>
            <label>Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading
                ? "Signing In..."
                : `Sign In as ${role === "student" ? "Student" : "Admin"}`}
            </button>
          </form>

          <p className="register-link">
            Don't have a student account?{" "}
            <Link to="/register">Create an account</Link>
          </p>

          <p className="security-note">
            <ShieldCheck size={15} />
            Your campus community, securely connected.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
