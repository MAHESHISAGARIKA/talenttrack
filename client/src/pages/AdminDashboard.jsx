import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/dashboard/admin");
      setDashboard(response.data.data);
    } catch (error) {
      console.log("Failed to fetch admin dashboard");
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
          <p className="tagline">Admin Dashboard</p>
          <h1>Welcome, {user?.name}</h1>
          <p>Monitor platform users, companies, internships and applications.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="big-number">{dashboard?.users?.totalUsers || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Total Internships</h3>
          <p className="big-number">
            {dashboard?.internships?.totalInternships || 0}
          </p>
        </div>

        <div className="stat-card">
          <h3>Total Applications</h3>
          <p className="big-number">
            {dashboard?.applications?.totalApplications || 0}
          </p>
        </div>
      </div>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>User Summary</h2>
        </div>

        <div className="mini-grid">
          <div className="mini-card">
            <span>Students</span>
            <strong>{dashboard?.users?.totalStudents || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Companies</span>
            <strong>{dashboard?.users?.totalCompanies || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Admins</span>
            <strong>{dashboard?.users?.totalAdmins || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Pending Companies</span>
            <strong>{dashboard?.companies?.pendingCompanies || 0}</strong>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>Company Summary</h2>
        </div>

        <div className="mini-grid">
          <div className="mini-card">
            <span>Total Profiles</span>
            <strong>{dashboard?.companies?.totalCompanyProfiles || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Approved</span>
            <strong>{dashboard?.companies?.approvedCompanies || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Rejected</span>
            <strong>{dashboard?.companies?.rejectedCompanies || 0}</strong>
          </div>

          <div className="mini-card">
            <span>Open Internships</span>
            <strong>{dashboard?.internships?.openInternships || 0}</strong>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-header">
          <h2>Recent Applications</h2>
        </div>

        {dashboard?.applications?.recentApplications?.length === 0 ? (
          <p>No applications yet.</p>
        ) : (
          <div className="activity-list">
            {dashboard?.applications?.recentApplications?.map((application) => (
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
          <h2>Admin Quick Actions</h2>
        </div>

        <div className="dashboard-grid">
          <Link to="/admin/users" className="stat-card">
            <h3>Manage Users</h3>
            <p>View students, companies and admin accounts.</p>
          </Link>

          <Link to="/admin/companies" className="stat-card">
            <h3>Company Approvals</h3>
            <p>Approve, reject or review company profiles.</p>
          </Link>

          <Link to="/admin/internships" className="stat-card">
            <h3>Manage Internships</h3>
            <p>View all internship posts and update status.</p>
          </Link>

          <Link to="/admin/applications" className="stat-card">
            <h3>View Applications</h3>
            <p>Monitor all student applications.</p>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;