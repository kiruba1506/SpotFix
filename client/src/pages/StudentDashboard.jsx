
import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  PlusCircle,
  User,
  LogOut,
  Bell,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Menu,
  X,
  ArrowRight,
  CalendarDays,
  Activity
} from "lucide-react";

import API from "../services/api";
import "./StudentDashboard.css";

function StudentDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("spotfixUser") || "null"
  );

  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    severity: "Medium"
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [myReports, setMyReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [reportsError, setReportsError] = useState("");

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("spotfixToken");
    localStorage.removeItem("spotfixUser");
    navigate("/login");
  };

  // Fetch student reports
  const fetchMyReports = useCallback(async () => {
    setReportsLoading(true);
    setReportsError("");

    try {
      const token = localStorage.getItem("spotfixToken");

      const response = await API.get("/issues/my-reports", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setMyReports(response.data.issues || []);
    } catch (err) {
      setReportsError(
        err.response?.data?.message ||
        "Unable to fetch your reports."
      );
    } finally {
      setReportsLoading(false);
    }
  }, []);

  // Load reports on Dashboard and My Reports pages
  useEffect(() => {
    if (activePage === "dashboard" || activePage === "reports") {
      fetchMyReports();
    }
  }, [activePage, fetchMyReports]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit issue
  const handleSubmitIssue = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("spotfixToken");

      const response = await API.post("/issues", formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setMessage(
        response.data.message || "Issue reported successfully!"
      );

      setFormData({
        title: "",
        description: "",
        category: "",
        location: "",
        severity: "Medium"
      });

      // Refresh dashboard report data
      await fetchMyReports();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to submit issue. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Dashboard statistics
  const totalReports = myReports.length;

  const inProgress = myReports.filter(
    (report) =>
      report.status?.toLowerCase() === "in progress"
  ).length;

  const resolved = myReports.filter(
    (report) =>
      report.status?.toLowerCase() === "resolved"
  ).length;

  const underReview = myReports.filter(
    (report) => {
      const status = report.status?.toLowerCase();
      return status === "pending" || status === "under review";
    }
  ).length;

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      page: "dashboard"
    },
    {
      name: "My Reports",
      icon: ClipboardList,
      page: "reports"
    },
    {
      name: "Report an Issue",
      icon: PlusCircle,
      page: "create"
    },
    {
      name: "Profile",
      icon: User,
      page: "profile"
    }
  ];

  const getStatusClass = (status) => {
    return (status || "Pending")
      .toLowerCase()
      .replace(/\s+/g, "-");
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="student-layout">

      {/* Sidebar */}
      <aside className={`student-sidebar ${sidebarOpen ? "open" : ""}`}>

        <div className="sidebar-brand">
          <div className="brand-icon">
            <MapPin size={23} />
          </div>

          <h2>SpotFix</h2>

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.page}
                className={`sidebar-item ${
                  activePage === item.page ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.page);
                  setSidebarOpen(false);
                  setMessage("");
                  setError("");
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <Activity size={20} />
            <div>
              <strong>SpotFix Support</strong>
              <span>Making campus better</span>
            </div>
          </div>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>

      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="student-main">

        {/* Header */}
        <header className="student-header">

          <div className="header-left">
            <button
              className="mobile-menu"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2>
                {activePage === "dashboard"
                  ? "Dashboard"
                  : activePage === "reports"
                  ? "My Reports"
                  : activePage === "create"
                  ? "Report an Issue"
                  : "My Profile"}
              </h2>

              <p>Campus Issue Reporting Platform</p>
            </div>
          </div>

          <div className="header-user">
            <div className="header-notification">
              <Bell size={19} />
            </div>

            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase() || "S"}
            </div>

            <div className="header-user-info">
              <strong>{user?.name || "Student"}</strong>
              <span>Student</span>
            </div>
          </div>

        </header>

        {/* Dashboard */}
        {activePage === "dashboard" && (
          <section className="dashboard-content">

            <div className="welcome-section">

              <div>
                <span className="section-eyebrow">
                  STUDENT PORTAL
                </span>

                <h1>
                  Welcome back,{" "}
                  {user?.name?.split(" ")[0] || "Student"}!
                </h1>

                <p>
                  Help make your campus a better place.
                  Report issues and track their progress.
                </p>
              </div>

              <button
                className="primary-action"
                onClick={() => {
                  setActivePage("create");
                  setMessage("");
                  setError("");
                }}
              >
                <PlusCircle size={18} />
                Report an Issue
              </button>

            </div>

            {/* Statistics */}
            <div className="stats-grid">

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon blue">
                    <ClipboardList size={22} />
                  </div>
                  <span className="stat-label">All Reports</span>
                </div>

                <h2>{reportsLoading ? "..." : totalReports}</h2>
                <p>Total issues submitted</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon orange">
                    <Clock size={22} />
                  </div>
                  <span className="stat-label">In Progress</span>
                </div>

                <h2>{reportsLoading ? "..." : inProgress}</h2>
                <p>Currently being addressed</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon green">
                    <CheckCircle size={22} />
                  </div>
                  <span className="stat-label">Resolved</span>
                </div>

                <h2>{reportsLoading ? "..." : resolved}</h2>
                <p>Successfully completed</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon red">
                    <AlertCircle size={22} />
                  </div>
                  <span className="stat-label">Under Review</span>
                </div>

                <h2>{reportsLoading ? "..." : underReview}</h2>
                <p>Waiting for attention</p>
              </div>

            </div>

            {/* Recent reports */}
            <div className="recent-section">

              <div>
                <h2>Recent Reports</h2>
                <p>
                  Track the latest issues you reported.
                </p>
              </div>

              <button
                onClick={() => setActivePage("reports")}
                className="view-all-button"
              >
                View All <ArrowRight size={16} />
              </button>

            </div>

            {reportsLoading && (
              <div className="empty-state">
                Loading your recent reports...
              </div>
            )}

            {!reportsLoading && reportsError && (
              <div className="error-message">
                {reportsError}
              </div>
            )}

            {!reportsLoading &&
              !reportsError &&
              myReports.length === 0 && (
                <div className="empty-state">
                  <div className="empty-icon">
                    <ClipboardList size={34} />
                  </div>

                  <h3>No reports yet</h3>

                  <p>
                    Your submitted campus issues will appear here.
                    Start by submitting your first report.
                  </p>

                  <button
                    className="primary-action"
                    onClick={() => setActivePage("create")}
                  >
                    <PlusCircle size={18} />
                    Report Your First Issue
                  </button>
                </div>
              )}

            {!reportsLoading &&
              !reportsError &&
              myReports.length > 0 && (
                <div className="reports-list">

                  {myReports.slice(0, 4).map((report) => (
                    <div
                      className="report-card"
                      key={report._id}
                    >

                      <div className="report-card-header">
                        <div className="report-title-group">
                          <div className="report-mini-icon">
                            <ClipboardList size={19} />
                          </div>

                          <div>
                            <h3>{report.title}</h3>
                            <span className="report-date">
                              <CalendarDays size={14} />
                              {formatDate(report.createdAt)}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`report-status ${getStatusClass(
                            report.status
                          )}`}
                        >
                          {report.status || "Pending"}
                        </span>
                      </div>

                      <p className="report-description">
                        {report.description}
                      </p>

                      <div className="report-details">
                        <span>
                          <strong>Category:</strong> {report.category}
                        </span>

                        <span>
                          <strong>Location:</strong> {report.location}
                        </span>

                        <span>
                          <strong>Severity:</strong> {report.severity}
                        </span>
                      </div>

                    </div>
                  ))}

                </div>
              )}

          </section>
        )}

        {/* My Reports */}
        {activePage === "reports" && (
          <section className="dashboard-content">

            <div className="page-heading">
              <div>
                <span className="section-eyebrow">
                  ISSUE TRACKING
                </span>
                <h1>My Reports</h1>
                <p>
                  View and track the campus issues you have submitted.
                </p>
              </div>

              <button
                className="primary-action"
                onClick={() => setActivePage("create")}
              >
                <PlusCircle size={18} />
                New Report
              </button>
            </div>

            {reportsLoading && (
              <div className="empty-state">
                Loading your reports...
              </div>
            )}

            {reportsError && (
              <div className="error-message">
                {reportsError}
              </div>
            )}

            {!reportsLoading &&
              !reportsError &&
              myReports.length === 0 && (
                <div className="empty-state">
                  <div className="empty-icon">
                    <ClipboardList size={34} />
                  </div>

                  <h3>No reports submitted yet</h3>

                  <p>
                    Your submitted campus issues will appear here.
                  </p>

                  <button
                    className="primary-action"
                    onClick={() => setActivePage("create")}
                  >
                    <PlusCircle size={18} />
                    Report an Issue
                  </button>
                </div>
              )}

            {!reportsLoading &&
              !reportsError &&
              myReports.length > 0 && (
                <div className="reports-list">

                  {myReports.map((report) => (
                    <div
                      className="report-card"
                      key={report._id}
                    >

                      <div className="report-card-header">
                        <div className="report-title-group">
                          <div className="report-mini-icon">
                            <ClipboardList size={19} />
                          </div>

                          <div>
                            <h3>{report.title}</h3>
                            <span className="report-date">
                              <CalendarDays size={14} />
                              {formatDate(report.createdAt)}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`report-status ${getStatusClass(
                            report.status
                          )}`}
                        >
                          {report.status || "Pending"}
                        </span>
                      </div>

                      <p className="report-description">
                        {report.description}
                      </p>

                      <div className="report-details">
                        <span>
                          <strong>Category:</strong> {report.category}
                        </span>

                        <span>
                          <strong>Location:</strong> {report.location}
                        </span>

                        <span>
                          <strong>Severity:</strong> {report.severity}
                        </span>

                        <span>
                          <strong>Assigned Department:</strong>{" "}
                          {report.assignedDepartment || "Not yet assigned"}
                        </span>
                      </div>

                    </div>
                  ))}

                </div>
              )}

          </section>
        )}

        {/* Report an Issue */}
        {activePage === "create" && (
          <section className="dashboard-content">

            <div className="form-heading">
              <span className="section-eyebrow">
                CAMPUS MAINTENANCE
              </span>

              <h1>Report a Campus Issue</h1>

              <p>
                Provide the details below to report a campus problem.
                Our administration team will review your report.
              </p>
            </div>

            <form
              className="issue-form"
              onSubmit={handleSubmitIssue}
            >

              <div className="form-group">
                <label>Issue Title *</label>

                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Broken classroom light"
                  value={formData.title}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description *</label>

                <textarea
                  name="description"
                  placeholder="Describe the issue in detail..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  maxLength={1000}
                  required
                />
              </div>

              <div className="form-row">

                <div className="form-group">
                  <label>Category *</label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select category</option>
                    <option value="Electrical">Electrical</option>
                    <option value="Water & Plumbing">
                      Water & Plumbing
                    </option>
                    <option value="Classroom/Lab Maintenance">
                      Classroom/Lab Maintenance
                    </option>
                    <option value="Internet/Wi-Fi">
                      Internet/Wi-Fi
                    </option>
                    <option value="Cleanliness & Sanitation">
                      Cleanliness & Sanitation
                    </option>
                    <option value="Furniture & Infrastructure">
                      Furniture & Infrastructure
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Severity *</label>

                  <select
                    name="severity"
                    value={formData.severity}
                    onChange={handleChange}
                    required
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>

              </div>

              <div className="form-group">
                <label>Campus Location *</label>

                <input
                  type="text"
                  name="location"
                  placeholder="e.g. Block A, Room 204"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              {message && (
                <div className="success-message">
                  <CheckCircle size={18} />
                  {message}
                </div>
              )}

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-action"
                  onClick={() => setActivePage("dashboard")}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-action submit-issue"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Issue"}
                  {!loading && <ArrowRight size={17} />}
                </button>
              </div>

            </form>

          </section>
        )}

        {/* Profile */}
        {activePage === "profile" && (
          <section className="dashboard-content">

            <div className="page-heading">
              <div>
                <span className="section-eyebrow">
                  ACCOUNT SETTINGS
                </span>

                <h1>My Profile</h1>

                <p>
                  View your student account information.
                </p>
              </div>
            </div>

            <div className="profile-card">

              <div className="profile-avatar">
                {user?.name?.charAt(0).toUpperCase() || "S"}
              </div>

              <h2>{user?.name || "Student"}</h2>

              <p>{user?.email || "No email available"}</p>

              <span>Student Account</span>

              <div className="profile-divider" />

              <div className="profile-information">
                <div>
                  <span>Full Name</span>
                  <strong>{user?.name || "Not available"}</strong>
                </div>

                <div>
                  <span>Email Address</span>
                  <strong>{user?.email || "Not available"}</strong>
                </div>

                <div>
                  <span>Account Type</span>
                  <strong>Student</strong>
                </div>
              </div>

            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default StudentDashboard;
