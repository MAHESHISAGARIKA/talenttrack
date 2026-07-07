import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

const StudentDashboard = () => {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/dashboard/student");
      setDashboard(response.data.data);
    } catch (error) {
      console.log("Failed to fetch student dashboard");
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
          <p className="tagline">Student Dashboard</p>
          <h1>Welcome, {user?.name}</h1>
          <p>Search internships, apply for roles, and track your applications.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Profile Status</h3>
          <p className="big-number">
            {dashboard?.profileCompleted ? "Completed" : "Pending"}
          </p>
          <Link to="/student/profile" className="text-link">
            Update Profile
          </Link>
        </div>

        <div className="stat-card">
          <h3>Total Applications</h3>
          <p className="big-number">{dashboard?.totalApplications || 0}</p>
          <Link to="/student/applications" className="text-link">
            View Applications
          </Link>
        </div>

        <div className="stat-card">
          <h3>Selected</h3>
          <p className="big-number">
            {dashboard?.statusCounts?.selected || 0}
          </p>
          <Link to="/internships" className="text-link">
            Browse Internships
          </Link>
        </div>
      </div>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>Application Status Summary</h2>
        </div>

        <div className="mini-grid">
          <div className="mini-card">
            <span>Applied</span>
            <strong>{dashboard?.statusCounts?.applied || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Shortlisted</span>
            <strong>{dashboard?.statusCounts?.shortlisted || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Interview</span>
            <strong>{dashboard?.statusCounts?.interview || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Rejected</span>
            <strong>{dashboard?.statusCounts?.rejected || 0}</strong>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>Recent Applications</h2>
          <Link to="/student/applications" className="text-link">
            View All
          </Link>
        </div>

        {dashboard?.recentApplications?.length === 0 ? (
          <p>No recent applications yet.</p>
        ) : (
          <div className="activity-list">
            {dashboard?.recentApplications?.map((application) => (
              <div className="activity-item" key={application._id}>
                <div>
                  <h4>{application.internship?.title}</h4>
                  <p>
                    {application.internship?.location} •{" "}
                    {application.internship?.internshipType}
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
          <Link to="/student/profile" className="stat-card">
            <h3>My Profile</h3>
            <p>Create or update your academic profile and skills.</p>
          </Link>

          <Link to="/internships" className="stat-card">
            <h3>Find Internships</h3>
            <p>Browse open internships and apply for suitable roles.</p>
          </Link>

          <Link to="/student/applications" className="stat-card">
            <h3>My Applications</h3>
            <p>Track application status and match score.</p>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default StudentDashboard;