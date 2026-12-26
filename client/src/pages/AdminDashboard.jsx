import AdminAnalytics from "../components/AdminAnalytics";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [updatingId, setUpdatingId] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const user = JSON.parse(localStorage.getItem("spotfixUser") || "{}");

  const statuses = [
    "Submitted",
    "Under Review",
    "Assigned",
    "In Progress",
    "Resolved",
    "Rejected"
  ];

  const departments = [
    "Electrical",
    "Civil Maintenance",
    "Plumbing",
    "IT Support",
    "Housekeeping"
  ];

  const fetchIssues = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("spotfixToken");

      const response = await API.get("/issues", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setIssues(response.data.issues || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load reports."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  const handleStatusChange = async (issueId, newStatus) => {
    try {
      setUpdatingId(issueId);
      setMessage("");

      const token = localStorage.getItem("spotfixToken");

      const response = await API.patch(
        `/issues/${issueId}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setIssues(previous =>
        previous.map(issue =>
          issue._id === issueId ? response.data.issue : issue
        )
      );

      setMessage("Issue status updated successfully!");
      setMessageType("success");
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Unable to update issue status."
      );
      setMessageType("error");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDepartmentChange = async (issueId, department) => {
    if (!department) return;

    try {
      setUpdatingId(issueId);
      setMessage("");

      const token = localStorage.getItem("spotfixToken");

      const response = await API.patch(
        `/issues/${issueId}/department`,
        { department },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setIssues(previous =>
        previous.map(issue =>
          issue._id === issueId ? response.data.issue : issue
        )
      );

      setMessage("Department assigned successfully!");
      setMessageType("success");
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Unable to assign department."
      );
      setMessageType("error");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("spotfixToken");
    localStorage.removeItem("spotfixUser");
    navigate("/login");
  };

  const filteredIssues = issues.filter(issue => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      issue.title?.toLowerCase().includes(searchText) ||
      issue.location?.toLowerCase().includes(searchText) ||
      issue.category?.toLowerCase().includes(searchText) ||
      issue.reportedBy?.name?.toLowerCase().includes(searchText);

    const matchesStatus =
      filterStatus === "All" || issue.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const totalIssues = issues.length;

  const pendingIssues = issues.filter(issue =>
    ["Submitted", "Under Review"].includes(issue.status)
  ).length;

  const inProgressIssues = issues.filter(issue =>
    ["Assigned", "In Progress"].includes(issue.status)
  ).length;

  const resolvedIssues = issues.filter(
    issue => issue.status === "Resolved"
  ).length;

  const getStatusClass = status =>
    `status-${status?.toLowerCase().replace(/\s+/g, "-")}`;

  const getSeverityClass = severity =>
    `severity-${severity?.toLowerCase()}`;

  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <h2>SpotFix</h2>
          <p>Administrator Panel</p>
        </div>

        <nav className="admin-navigation">
          <a className="active" href="#dashboard">
            <span>▦</span> Dashboard
          </a>

          <a href="#issues">
            <span>☷</span> Manage Issues
          </a>
        </nav>

        <button
          className="admin-logout"
          onClick={handleLogout}
        >
          <span>↪</span> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Header */}
        <header className="admin-header">
          <div>
            <h2>Administrator Dashboard</h2>
            <p>Monitor and manage campus issues</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">
              {user.name?.charAt(0).toUpperCase() || "A"}
            </div>

            <div>
              <strong>{user.name || "Administrator"}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <section id="dashboard" className="admin-content">

          {/* Welcome */}
          <div className="admin-welcome">
            <h1>Welcome back, {user.name || "Administrator"}!</h1>

            <p className="admin-subtitle">
              Here's an overview of campus issues reported by students.
            </p>
          </div>

          {/* Statistics */}
          <div className="admin-stats">

            <div className="admin-stat-card">
              <div className="admin-stat-top">
                <span>Total Reports</span>
                <div className="admin-stat-icon blue">▤</div>
              </div>
              <h2>{totalIssues}</h2>
              <p>All reported campus issues</p>
            </div>
           
            <div className="admin-stat-card">
              <div className="admin-stat-top">
                <span>Pending Review</span>
                <div className="admin-stat-icon orange">◷</div>
              </div>
              <h2>{pendingIssues}</h2>
              <p>Awaiting further action</p>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-top">
                <span>In Progress</span>
                <div className="admin-stat-icon purple">⚙</div>
              </div>
              <h2>{inProgressIssues}</h2>
              <p>Currently being handled</p>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-top">
                <span>Resolved</span>
                <div className="admin-stat-icon green">✓</div>
              </div>
              <h2>{resolvedIssues}</h2>
              <p>Successfully completed</p>
            </div>

          </div>
           <AdminAnalytics issues={issues} />
           
          {/* Manage Issues */}
          <section id="issues" className="admin-issues-section">

            <div className="admin-section-heading">
              <div>
                <h2>Reported Campus Issues</h2>
                <p>
                  View, assign and manage issues submitted by students.
                </p>
              </div>

              <button
                onClick={fetchIssues}
                className="admin-refresh"
                disabled={loading}
              >
                ↻ {loading ? "Refreshing..." : "Refresh"}
              </button>
            </div>

            {/* Feedback */}
            {message && (
              <p className={`admin-update-message ${messageType}`}>
                {message}
              </p>
            )}

            {/* Search and Filter */}
            <div className="admin-filters">

              <div className="admin-search-box">
                <span>⌕</span>
                <input
                  type="text"
                  placeholder="Search by title, location, category or student..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <select
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
              >
                <option value="All">All Statuses</option>

                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

            </div>

            {/* Issues Table */}
            {loading ? (
              <p className="admin-message">
                Loading reports...
              </p>
            ) : error ? (
              <div className="admin-error">
                <p>{error}</p>
                <button onClick={fetchIssues}>
                  Try Again
                </button>
              </div>
            ) : filteredIssues.length === 0 ? (
              <div className="admin-empty-state">
                <div>☷</div>
                <h3>No matching reports found</h3>
                <p>Try changing your search or status filter.</p>
              </div>
            ) : (
              <div className="admin-table-wrapper">

                <table className="admin-table">

                  <thead>
                    <tr>
                      <th>Issue Details</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Severity</th>
                      <th>Reported By</th>
                      <th>Assign Department</th>
                      <th>Update Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredIssues.map(issue => (
                      <tr key={issue._id}>

                        <td className="admin-issue-details">
                          <strong>{issue.title}</strong>
                          <small>{issue.description}</small>
                        </td>

                        <td>{issue.category}</td>

                        <td>{issue.location}</td>

                        <td>
                          <span className={getSeverityClass(issue.severity)}>
                            {issue.severity}
                          </span>
                        </td>

                        <td>
                          {issue.reportedBy?.name || "Student"}
                        </td>

                        <td>
                          <select
                            className="admin-status-select"
                            value={issue.assignedDepartment || ""}
                            disabled={updatingId === issue._id}
                            onChange={e =>
                              handleDepartmentChange(
                                issue._id,
                                e.target.value
                              )
                            }
                          >
                            <option value="">Select Department</option>

                            {departments.map(department => (
                              <option key={department} value={department}>
                                {department}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td>
                          <div className="admin-status-cell">
                            <span className={getStatusClass(issue.status)}>
                              {issue.status}
                            </span>

                            <select
                              className="admin-status-select"
                              value={issue.status}
                              disabled={updatingId === issue._id}
                              onChange={e =>
                                handleStatusChange(
                                  issue._id,
                                  e.target.value
                                )
                              }
                            >
                              {statuses.map(status => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>

                            {updatingId === issue._id && (
                              <small className="admin-updating">
                                Updating...
                              </small>
                            )}
                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>
            )}

            {!loading && !error && filteredIssues.length > 0 && (
              <div className="admin-table-footer">
                Showing {filteredIssues.length} of {totalIssues} reports
              </div>
            )}

          </section>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
