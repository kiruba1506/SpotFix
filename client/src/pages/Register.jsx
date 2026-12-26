
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, ShieldCheck } from "lucide-react";
import API from "../services/api";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    studentId: "",
    department: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/auth/register", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        studentId: formData.studentId.trim(),
        department: formData.department,
        password: formData.password,
      });

      setSuccess(response.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-brand">
        <div>
          <div className="brand-logo">
            <MapPin size={25} />
          </div>
          <h1>SpotFix</h1>
          <p>Making our campus better, together.</p>
        </div>

        <div className="brand-message">
          <h2>Be the change your campus needs.</h2>
          <p>
            Join your campus community, report issues,
            support improvements and make a difference.
          </p>
        </div>

        <div className="brand-footer">
          <ShieldCheck size={18} />
          Transparent. Connected. Accountable.
        </div>
      </div>

      <div className="register-form-section">
        <div className="register-card">
          <span className="welcome-label">JOIN SPOTFIX</span>
          <h2>Create your account</h2>
          <p className="register-subtitle">
            Register as a student to get started.
          </p>

          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">{success}</p>}

          <form onSubmit={handleRegister}>
            <label>Full name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>College email</label>
            <input
              type="email"
              name="email"
              placeholder="you@college.edu"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Student ID</label>
            <input
              type="text"
              name="studentId"
              placeholder="Enter your student ID"
              value={formData.studentId}
              onChange={handleChange}
              required
            />

            <label>Department</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select your department</option>
              <option value="CSE">Computer Science and Engineering</option>
              <option value="IT">Information Technology</option>
              <option value="ECE">Electronics and Communication</option>
              <option value="EEE">Electrical and Electronics</option>
              <option value="MECH">Mechanical Engineering</option>
              <option value="CIVIL">Civil Engineering</option>
              <option value="OTHER">Other</option>
            </select>

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              minLength={8}
              required
            />

            <label>Confirm password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              minLength={8}
              required
            />

            <button
              type="submit"
              className="register-button"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="login-link">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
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

export default Register;
