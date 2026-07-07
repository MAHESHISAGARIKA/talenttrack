import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

const CompanyDashboard = () => {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/dashboard/company");
      setDashboard(response.data.data);
    } catch (error) {
      console.log("Failed to fetch company dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return <div className="page-center">Loading dashboard...</div>;
  }

  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <div>
          <p className="tagline">Company Dashboard</p>
          <h1>Welcome, {user?.name}</h1>
          <p>Post internships, manage applicants, and update hiring status.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Company Profile</h3>
          <p className="big-number">
            {dashboard?.profileCompleted ? "Completed" : "Pending"}
          </p>
          <Link to="/company/profile" className="text-link">
            Update Profile
          </Link>
        </div>

        <div className="stat-card">
          <h3>Total Internships</h3>
          <p className="big-number">{dashboard?.totalInternships || 0}</p>
          <Link to="/company/internships" className="text-link">
            Manage Posts
          </Link>
        </div>

        <div className="stat-card">
          <h3>Total Applications</h3>
          <p className="big-number">{dashboard?.totalApplications || 0}</p>
          <Link to="/company/internships" className="text-link">
            View Applicants
          </Link>
        </div>
      </div>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>Internship Summary</h2>
        </div>

        <div className="mini-grid">
          <div className="mini-card">
            <span>Open Posts</span>
            <strong>{dashboard?.openInternships || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Closed Posts</span>
            <strong>{dashboard?.closedInternships || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Shortlisted</span>
            <strong>{dashboard?.statusCounts?.shortlisted || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Selected</span>
            <strong>{dashboard?.statusCounts?.selected || 0}</strong>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>Recent Applicants</h2>
          <Link to="/company/internships" className="text-link">
            View All
          </Link>
        </div>

        {dashboard?.recentApplications?.length === 0 ? (
          <p>No applications received yet.</p>
        ) : (
          <div className="activity-list">
            {dashboard?.recentApplications?.map((application) => (
              <div className="activity-item" key={application._id}>
                <div>
                  <h4>{application.studentUser?.name}</h4>
                  <p>
                    Applied for {application.internship?.title} • Match Score:{" "}
                    {application.matchScore}%
                  </p>
                </div>

                <span className="status-badge">{application.status}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>Quick Actions</h2>
        </div>

        <div className="dashboard-grid">
          <Link to="/company/profile" className="stat-card">
            <h3>Company Profile</h3>
            <p>Add or update your company details.</p>
          </Link>

          <Link to="/company/post-internship" className="stat-card">
            <h3>Post Internship</h3>
            <p>Create a new internship opportunity.</p>
          </Link>

          <Link to="/company/internships" className="stat-card">
            <h3>Manage Applicants</h3>
            <p>Review applications and update hiring status.</p>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default CompanyDashboard;