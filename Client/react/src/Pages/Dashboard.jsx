import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import "../App.css";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/");
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data.user);
      } catch (error) {
        localStorage.removeItem("token");
        toast.error("Session expired. Please login again.");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully.");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-loading">
          <div className="spinner-lg" />
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  return (
    <div className="dashboard-page">
      {/* Top Navigation Bar */}
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <span className="nav-logo">⚡</span>
          <span className="nav-title">MyApp</span>
        </div>
        <div className="nav-right">
          <span className="nav-user">{user?.name}</span>
          <button className="logout-btn" onClick={handleLogout}>
            <span>🚪</span> Logout
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <main className="dashboard-content">
        {/* Welcome Header */}
        <div className="welcome-section">
          <h1>Welcome back, {user?.name?.split(" ")[0] || "User"}! 👋</h1>
          <p>Here&apos;s an overview of your account.</p>
        </div>

        {/* Profile Card */}
        <div className="dashboard-grid">
          <div className="dash-card profile-card">
            <div className="card-header">
              <span className="card-icon">👤</span>
              <h2>Profile</h2>
            </div>
            <div className="card-body">
              <div className="info-row">
                <span className="info-label">Name</span>
                <span className="info-value">{user?.name}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Email</span>
                <span className="info-value">{user?.email}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Member Since</span>
                <span className="info-value">{memberSince}</span>
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="dash-card stats-card">
            <div className="card-header">
              <span className="card-icon">📊</span>
              <h2>Account Stats</h2>
            </div>
            <div className="card-body stats-grid">
              <div className="stat-item">
                <span className="stat-value">Active</span>
                <span className="stat-label">Status</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{user?.name?.split(" ")[0] || "—"}</span>
                <span className="stat-label">Display Name</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{user?.email?.split("@")[1] || "—"}</span>
                <span className="stat-label">Email Domain</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">7 Days</span>
                <span className="stat-label">Token Validity</span>
              </div>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="dash-card actions-card">
            <div className="card-header">
              <span className="card-icon">⚡</span>
              <h2>Quick Actions</h2>
            </div>
            <div className="card-body actions-grid">
              <button className="action-btn" onClick={() => toast.success("Feature coming soon!")}>
                <span>📝</span> Edit Profile
              </button>
              <button className="action-btn" onClick={() => toast.success("Feature coming soon!")}>
                <span>🔒</span> Change Password
              </button>
              <button className="action-btn" onClick={() => toast.success("Feature coming soon!")}>
                <span>📧</span> Email Settings
              </button>
              <button className="action-btn danger" onClick={handleLogout}>
                <span>🚪</span> Logout
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
