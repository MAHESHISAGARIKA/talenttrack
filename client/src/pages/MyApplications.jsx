import { useEffect, useState } from "react";
import api from "../api/api";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const response = await api.get("/applications/my");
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
          <p className="tagline">Application Tracking</p>
          <h1>My Applications</h1>
          <p>Track your internship application status and match score.</p>
        </div>
      </div>

      <div className="card-grid">
        {applications.length === 0 ? (
          <p>You have not applied for any internships yet.</p>
        ) : (
          applications.map((application) => (
            <div className="item-card" key={application._id}>
              <h3>{application.internship?.title}</h3>

              <p>
                <strong>Location:</strong> {application.internship?.location}
              </p>

              <p>
                <strong>Type:</strong> {application.internship?.internshipType}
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
            </div>
          ))
        )}
      </div>
    </main>
  );
};

export default MyApplications;