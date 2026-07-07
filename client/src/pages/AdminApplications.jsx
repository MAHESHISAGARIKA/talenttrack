import { useEffect, useState } from "react";
import api from "../api/api";

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const response = await api.get("/admin/applications");
      setApplications(response.data.data.applications);
    } catch (error) {
      console.log("Failed to fetch applications");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <main className="list-page">
      <div className="page-header">
        <div>
          <p className="tagline">Admin Panel</p>
          <h1>All Applications</h1>
          <p>Monitor student applications across the whole platform.</p>
        </div>
      </div>

      <div className="card-grid">
        {applications.length === 0 ? (
          <p>No applications found.</p>
        ) : (
          applications.map((application) => (
            <div className="item-card" key={application._id}>
              <h3>{application.studentUser?.name}</h3>

              <p>
                <strong>Student Email:</strong> {application.studentUser?.email}
              </p>

              <p>
                <strong>University:</strong>{" "}
                {application.studentProfile?.university}
              </p>

              <p>
                <strong>Degree:</strong> {application.studentProfile?.degree}
              </p>

              <p>
                <strong>Internship:</strong> {application.internship?.title}
              </p>

              <p>
                <strong>Company:</strong> {application.companyUser?.name}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className="status-badge">{application.status}</span>
              </p>

              <p>
                <strong>Match Score:</strong> {application.matchScore}%
              </p>

              <p>
                <strong>Applied Date:</strong>{" "}
                {new Date(application.createdAt).toLocaleDateString()}
              </p>

              {application.cvUrl && (
                <a
                  className="secondary-btn small-btn"
                  href={application.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View CV
                </a>
              )}
            </div>
          ))
        )}
      </div>
    </main>
  );
};

export default AdminApplications;